import { Env, nid, nowIso } from './util';

export type EmailKind = 'verification' | 'service_overdue';
export type EmailStatus = 'sent' | 'failed' | 'skipped';

type Block = { text: string; html: string };

const INK = '#1C1A17';
const MUTED = '#6F6A63';
const PAPER = '#F3F1EC';
const LINE = '#E4DFD6';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** One column, paper background, the same shell for every Servizio email. */
export function renderEmail(blocks: Block[], footer: string): { text: string; html: string } {
  const text = [...blocks.map((b) => b.text), '', footer, '', 'Servizio by Inovateks'].join('\n');
  const inner = blocks.map((b) => b.html).join('');
  const html = `<!DOCTYPE html>
<html>
<body style="margin:0;padding:24px;background:${PAPER};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:${INK};">
  <div style="max-width:480px;margin:0 auto;">
    <div style="padding:28px;background:#ffffff;border:1px solid ${LINE};border-radius:12px;">
      ${inner}
    </div>
    <p style="margin:16px 0 0;font-size:12px;line-height:18px;color:${MUTED};">${escapeHtml(footer)}</p>
    <p style="margin:8px 0 0;font-size:12px;line-height:18px;color:${MUTED};">Servizio by Inovateks</p>
  </div>
</body>
</html>`;
  return { text, html };
}

function paragraph(text: string, lead = false): Block {
  return {
    text,
    html: `<p style="margin:${lead ? '0 0 16px' : '0 0 12px'};font-size:${lead ? '18px' : '15px'};line-height:${lead ? '26px' : '22px'};font-weight:${lead ? '600' : '400'};color:${INK};">${escapeHtml(text)}</p>`,
  };
}

export function verificationMessage(code: string): { subject: string; text: string; html: string } {
  const { text, html } = renderEmail(
    [
      paragraph(`Your verification code is ${code}`, true),
      paragraph('Enter this code in Servizio to continue. It expires in 10 minutes.'),
      paragraph(
        'If your email app does not suggest the code, copy it from this email and paste it into Servizio.'
      ),
      paragraph('Do not share this code. If you did not ask for it, you can ignore this email.'),
    ],
    'This message is only for signing in. It is not a service reminder.'
  );
  return { subject: `Your verification code is ${code}`, text, html };
}

export type OverdueLine = { name: string; detail: string };

export function overdueMessage(
  language: 'en' | 'id',
  lines: OverdueLine[]
): { subject: string; text: string; html: string } {
  const n = lines.length;
  const id = language === 'id';
  const subject =
    n === 1
      ? id
        ? 'Servis terlambat'
        : 'Service overdue'
      : id
        ? `${n} servis terlambat`
        : `${n} services overdue`;
  const intro = id
    ? 'Servis ini sudah lewat tanggal atau jarak yang diatur.'
    : 'These services are past the date or distance you set.';
  const listText = lines.map((line) => `- ${line.name} — ${line.detail}`).join('\n');
  const next = id
    ? 'Buka Servizio untuk mencatat servis atau mengubah tanggalnya.'
    : 'Open Servizio to log the service or change the date.';
  const { text, html } = renderEmail(
    [
      paragraph(subject, true),
      paragraph(intro),
      {
        text: listText,
        html: `<ul style="margin:0 0 16px;padding:0 0 0 18px;">${lines
          .map(
            (line) =>
              `<li style="margin:0 0 8px;font-size:15px;line-height:22px;color:${INK};">${escapeHtml(line.name)} — ${escapeHtml(line.detail)}</li>`
          )
          .join('')}</ul>`,
      },
      paragraph(next),
      {
        text: 'https://servizio.ai.id',
        html: `<p style="margin:0;font-size:15px;line-height:22px;"><a href="https://servizio.ai.id" style="color:${INK};">servizio.ai.id</a></p>`,
      },
    ],
    id
      ? 'Email ini aktif sejak awal. Matikan di Akun. Kode masuk tetap terkirim.'
      : 'This email is on from the start. Turn it off in Account. Sign-in codes still arrive.'
  );
  return { subject, text, html };
}

export async function deliverEmail(
  env: Env,
  input: {
    kind: EmailKind;
    to: string;
    userId: string | null;
    subject: string;
    text: string;
    html: string;
    status?: EmailStatus;
    day?: string | null;
    detail?: Record<string, unknown>;
    error?: string | null;
  }
): Promise<{ ok: boolean; id: string | null }> {
  const logId = nid('eml');
  let status: EmailStatus = input.status ?? 'failed';
  let providerId: string | null = null;
  let error: string | null = input.error ?? null;

  if (status !== 'skipped') {
    if (!env.RESEND_API_KEY) {
      status = 'failed';
      error = 'email_not_configured';
    } else {
      const from = env.RESEND_FROM || 'Servizio <onboarding@resend.dev>';
      try {
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            authorization: `Bearer ${env.RESEND_API_KEY}`,
            'content-type': 'application/json',
          },
          body: JSON.stringify({
            from,
            to: [input.to],
            subject: input.subject,
            text: input.text,
            html: input.html,
          }),
        });
        if (res.ok) {
          const body = (await res.json()) as { id?: string };
          status = 'sent';
          providerId = body.id ?? null;
          error = null;
        } else {
          status = 'failed';
          error = (await res.text()).slice(0, 300);
        }
      } catch (err) {
        status = 'failed';
        error = err instanceof Error ? err.message : 'send_failed';
      }
    }
  }

  try {
    await env.DB.prepare(
      `INSERT INTO email_logs
        (id, user_id, to_email, kind, subject, status, provider_id, error, day, detail_json, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        logId,
        input.userId,
        input.to,
        input.kind,
        input.kind === 'verification' ? 'Verification code' : input.subject,
        status,
        providerId,
        error,
        input.day ?? null,
        input.detail ? JSON.stringify(input.detail) : null,
        nowIso()
      )
      .run();
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'email_log_failed',
        kind: input.kind,
        error: err instanceof Error ? err.message : 'log_failed',
      })
    );
  }

  console.log(
    JSON.stringify({
      event: 'email',
      kind: input.kind,
      status,
      userId: input.userId,
      logId,
      providerId,
    })
  );

  return { ok: status === 'sent' || status === 'skipped', id: providerId };
}
