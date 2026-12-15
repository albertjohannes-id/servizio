import { deliverEmail, overdueMessage, OverdueLine } from './email';
import { Env } from './util';

const SEND_CAP = 80;

type BlobAsset = {
  id?: string;
  name?: string;
  type?: string;
  archived?: boolean;
  scheduleByDate?: boolean;
  nextServiceAt?: string;
  usageEnabled?: boolean;
  usageCurrent?: number | null;
  usageNextDue?: number | null;
};

/** 07:00 in Jakarta, which is 00:00 UTC. The cron uses that hour. */
export function jakartaDay(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

function dayNumber(iso: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  return Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])) / 86400000;
}

function overdueLines(assets: BlobAsset[], day: string, language: 'en' | 'id'): OverdueLine[] {
  const today = dayNumber(day);
  if (today == null) return [];
  const lines: OverdueLine[] = [];
  for (const asset of assets) {
    if (!asset || asset.archived) continue;
    const name = (asset.name ?? '').trim() || (language === 'id' ? 'Aset' : 'Asset');
    if (asset.scheduleByDate !== false && asset.nextServiceAt) {
      const due = dayNumber(asset.nextServiceAt);
      if (due != null && due < today) {
        const n = today - due;
        lines.push({
          name,
          detail:
            language === 'id'
              ? `terlambat ${n} hari`
              : n === 1
                ? '1 day overdue'
                : `${n} days overdue`,
        });
        continue;
      }
    }
    const tracksKm = asset.type === 'car' || asset.type === 'motorcycle';
    if (
      tracksKm &&
      asset.usageEnabled &&
      asset.usageCurrent != null &&
      asset.usageNextDue != null &&
      asset.usageCurrent >= asset.usageNextDue
    ) {
      const n = Math.round(asset.usageCurrent - asset.usageNextDue);
      lines.push({
        name,
        detail:
          language === 'id' ? `${n} km lewat servis berikutnya` : `${n} km past the next service`,
      });
    }
  }
  return lines.slice(0, 20);
}

export async function sendOverdueReminders(env: Env, now = new Date()): Promise<void> {
  const day = jakartaDay(now);
  if (!env.RESEND_API_KEY) {
    console.error(JSON.stringify({ event: 'email', kind: 'service_overdue', status: 'failed', error: 'not_configured' }));
    return;
  }

  const rows = await env.DB.prepare(
    `SELECT u.id AS user_id, u.email, s.blob_json
     FROM users u
     JOIN sync_state s ON s.user_id = u.id
     WHERE u.email_verified = 1
     ORDER BY u.id`
  ).all<{ user_id: string; email: string; blob_json: string }>();

  let sent = 0;
  for (const row of rows.results ?? []) {
    if (sent >= SEND_CAP) {
      console.log(JSON.stringify({ event: 'email', kind: 'service_overdue', status: 'capped', day }));
      break;
    }

    let blob: { assets?: BlobAsset[]; language?: string; notifyOverdueEmail?: boolean };
    try {
      blob = JSON.parse(row.blob_json) as typeof blob;
    } catch {
      console.error(JSON.stringify({ event: 'email', kind: 'service_overdue', status: 'failed', userId: row.user_id, error: 'bad_blob' }));
      continue;
    }

    const language = blob.language === 'id' ? 'id' : 'en';
    const lines = overdueLines(blob.assets ?? [], day, language);
    if (!lines.length) continue;

    const already = await env.DB.prepare(
      `SELECT id FROM email_logs
       WHERE user_id = ? AND kind = 'service_overdue' AND day = ? AND status IN ('sent', 'skipped')
       LIMIT 1`
    )
      .bind(row.user_id, day)
      .first<{ id: string }>();
    if (already) continue;

    const message = overdueMessage(language, lines);
    const detail = { day, count: lines.length };
    if (blob.notifyOverdueEmail === false) {
      await deliverEmail(env, {
        kind: 'service_overdue',
        to: row.email,
        userId: row.user_id,
        subject: message.subject,
        text: message.text,
        html: message.html,
        status: 'skipped',
        day,
        detail: { ...detail, reason: 'opt_out' },
      });
      continue;
    }

    const result = await deliverEmail(env, {
      kind: 'service_overdue',
      to: row.email,
      userId: row.user_id,
      subject: message.subject,
      text: message.text,
      html: message.html,
      day,
      detail,
    });
    if (result.ok) sent += 1;
  }
}
