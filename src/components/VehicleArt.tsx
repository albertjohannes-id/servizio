import React from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  Line,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';
import { AssetType } from '../domain/types';
import { defaultBody, defaultPaint } from '../data/vehicleLooks';

const INK = '#1C1A17';
const GLASS = '#D7E1E8';
const METAL = '#C8C2B8';
const BRASS = '#C4A574';
const SEAT = '#8A5A3A';

function mix(hex: string, toward: string, amount: number): string {
  const parse = (h: string) => [
    parseInt(h.slice(1, 3), 16),
    parseInt(h.slice(3, 5), 16),
    parseInt(h.slice(5, 7), 16),
  ];
  const a = parse(hex.length === 7 ? hex : '#E4D2B8');
  const b = parse(toward);
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * amount));
  return `#${c.map((n) => n.toString(16).padStart(2, '0')).join('')}`;
}

function edge(paint: string) {
  return { stroke: INK, strokeOpacity: 0.22, strokeWidth: 1.25 };
}

function Wheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <G>
      <Circle cx={cx} cy={cy} r={r} fill={INK} />
      <Circle cx={cx} cy={cy} r={r * 0.62} fill="#E6E1D8" />
      <Circle cx={cx} cy={cy} r={r * 0.18} fill={INK} />
    </G>
  );
}

function Car({ paint, body, fill }: { paint: string; body: string; fill: string }) {
  const e = edge(paint);
  const light = mix(paint, '#ffffff', 0.45);
  let shell = 'M18 98 C18 86 28 74 44 64 L62 50 C72 40 86 36 102 36 H124 C136 36 146 44 154 56 L164 72 C170 82 172 90 172 98 Z';
  let glass = 'M70 48 L86 38 H120 L134 50 L72 58 Z';
  if (body === 'suv') {
    shell = 'M16 98 V62 C16 52 24 42 38 34 H128 C142 34 154 44 160 56 V98 Z';
    glass = 'M42 46 H118 L132 58 H40 Z';
  } else if (body === 'mpv') {
    shell = 'M12 98 V58 C12 46 22 36 36 30 H142 C156 30 166 42 166 54 V98 Z';
    glass = 'M40 44 H92 V62 H38 Z M100 44 H140 L150 58 H100 Z';
  } else if (body === 'hatchback') {
    shell = 'M24 98 C26 80 40 58 58 46 L78 36 H112 C128 36 140 48 150 66 L156 98 Z';
    glass = 'M64 50 L80 38 H108 L122 52 L62 60 Z';
  } else if (body === 'pickup') {
    shell = 'M14 98 V64 L28 48 H78 L90 62 H166 V98 Z';
    glass = 'M36 58 L46 50 H74 L84 62 H34 Z';
  }
  return (
    <G>
      <Path d={shell} fill={fill} {...e} />
      <Path d={glass} fill={GLASS} />
      {body === 'suv' ? (
        <Path d="M40 30 H130" stroke={INK} strokeOpacity={0.35} strokeWidth={2} strokeLinecap="round" />
      ) : null}
      {body === 'pickup' ? <Path d="M90 62 H164" stroke={INK} strokeOpacity={0.2} strokeWidth={1.2} /> : null}
      <Path d="M22 78 H36" stroke={light} strokeWidth={2.2} strokeLinecap="round" />
      <Circle cx={158} cy={72} r={3} fill="#C45A4A" />
      <Wheel cx={48} cy={98} r={14} />
      <Wheel cx={132} cy={98} r={14} />
    </G>
  );
}

function Tire({ cx, cy, r, thick }: { cx: number; cy: number; r: number; thick?: boolean }) {
  return (
    <G>
      <Circle cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth={thick ? 7 : 3.6} />
      <Circle cx={cx} cy={cy} r={r * 0.42} fill="none" stroke="#D5D0C8" strokeWidth={1.5} />
      <Circle cx={cx} cy={cy} r={2.1} fill={INK} />
    </G>
  );
}

function Bike({ paint, body }: { paint: string; body: string }) {
  const folding = body === 'folding';
  const road = body === 'road' || body === 'gravel';
  const mtb = body === 'mtb';
  const rear = folding ? 58 : 42;
  const front = folding ? 122 : 136;
  const cy = folding ? 92 : 90;
  const r = folding ? 16 : mtb ? 26 : body === 'gravel' ? 23 : road ? 21 : 24;
  const seatX = folding ? 72 : 68;
  const seatY = folding ? 70 : 52;
  const headX = folding ? 104 : 112;
  const headY = folding ? 68 : 50;
  const bbX = folding ? 86 : 84;
  const frame = `M ${rear} ${cy} L ${bbX} ${cy - 2} L ${seatX} ${seatY} L ${headX} ${headY} L ${bbX} ${cy - 2} M ${seatX} ${seatY} L ${rear} ${cy}`;
  const bars = road
    ? `M ${headX} ${headY} C ${headX + 18} ${headY} ${headX + 22} ${headY + 12} ${headX + 12} ${headY + 18}`
    : mtb
      ? `M ${headX - 8} ${headY - 10} L ${headX + 20} ${headY - 12}`
      : `M ${headX} ${headY} L ${headX + 8} ${headY - 16} L ${headX - 14} ${headY - 14}`;
  return (
    <G>
      <Path d={frame} fill="none" stroke={INK} strokeOpacity={0.28} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <Path d={frame} fill="none" stroke={paint} strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" />
      <Path
        d={mtb ? `M ${headX - 2} ${headY} L ${front - 4} ${cy} M ${headX + 3} ${headY} L ${front + 3} ${cy}` : `M ${headX} ${headY} L ${front} ${cy}`}
        fill="none"
        stroke={paint}
        strokeWidth={3.2}
        strokeLinecap="round"
      />
      <Path d={bars} fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      <Ellipse cx={seatX - 2} cy={seatY - 8} rx={10} ry={3.4} fill={SEAT} />
      {body === 'city' ? (
        <Path d={`M ${front + 4} ${headY - 4} h 16 v 12 h -14 z`} fill="#E6D3B4" stroke="#8A6A45" strokeWidth={1} />
      ) : null}
      {body === 'gravel' ? <Ellipse cx={(seatX + headX) / 2} cy={seatY + 8} rx={9} ry={4.2} fill="#C4B49A" /> : null}
      {folding ? <Circle cx={(seatX + bbX) / 2} cy={(seatY + cy) / 2} r={3.4} fill={INK} /> : null}
      <Tire cx={rear} cy={cy} r={r} thick={mtb} />
      <Tire cx={front} cy={cy} r={r} thick={mtb} />
    </G>
  );
}

function Scooter({ fill, paint }: { fill: string; paint: string }) {
  const e = edge(paint);
  return (
    <G>
      <Wheel cx={46} cy={102} r={16} />
      <Wheel cx={136} cy={102} r={16} />
      <Path d="M62 90 H118" stroke={METAL} strokeWidth={5} strokeLinecap="round" />
      <Path d="M30 78 C34 52 52 46 68 52 L76 78 Z" fill={fill} {...e} />
      <Path d="M100 84 C112 62 142 64 148 82 V94 H104 Z" fill={fill} {...e} />
      <Ellipse cx={122} cy={66} rx={20} ry={6.5} fill={SEAT} />
      <Circle cx={48} cy={64} r={6} fill="#F7F4EE" stroke={INK} strokeOpacity={0.28} />
      <Path d="M58 58 H78" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  );
}

function Cub({ fill, paint }: { fill: string; paint: string }) {
  const e = edge(paint);
  return (
    <G>
      <Wheel cx={42} cy={102} r={16} />
      <Wheel cx={140} cy={102} r={16} />
      <Path
        d="M42 102 L84 102 L96 64 L140 102 M84 102 L72 58 H104"
        fill="none"
        stroke={INK}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M68 60 H108 C118 60 122 68 118 76 H74 Z" fill={fill} {...e} />
      <Ellipse cx={112} cy={70} rx={18} ry={5} fill={SEAT} />
      <Circle cx={64} cy={52} r={5} fill="#F7F4EE" stroke={INK} strokeOpacity={0.25} />
    </G>
  );
}

function SportBike({ fill, paint }: { fill: string; paint: string }) {
  const e = edge(paint);
  return (
    <G>
      <Wheel cx={46} cy={100} r={18} />
      <Wheel cx={140} cy={100} r={18} />
      <Path
        d="M46 100 L84 100 L98 62 L140 100 M84 100 L70 58"
        fill="none"
        stroke={INK}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M62 66 C82 46 118 46 142 66 L132 76 C112 60 86 60 70 74 Z" fill={fill} {...e} />
      <Path d="M96 58 H122 L128 68 H100 Z" fill={GLASS} />
      <Path d="M108 50 C122 44 136 48 142 56" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Ellipse cx={128} cy={72} rx={12} ry={4} fill={SEAT} />
    </G>
  );
}

function CentralAc({ fill, paint }: { fill: string; paint: string }) {
  const side = mix(paint, '#1C1A17', 0.18);
  const top = mix(paint, '#ffffff', 0.4);
  return (
    <G>
      <Path d="M28 46 L46 34 H156 L140 46 Z" fill={top} stroke={INK} strokeOpacity={0.16} />
      <Path d="M140 46 L156 34 V78 L140 90 Z" fill={side} />
      <Path d="M28 46 H140 V84 Q140 92 132 92 H36 Q28 92 28 84 Z" fill={fill} stroke={INK} strokeOpacity={0.2} />
      <Rect x={38} y={66} width={92} height={16} rx={3} fill="#E7EEF2" />
      <Line x1={44} y1={70} x2={124} y2={70} stroke="#9AABBB" strokeWidth={1.2} />
      <Line x1={44} y1={74} x2={124} y2={74} stroke="#9AABBB" strokeWidth={1.2} />
      <Line x1={44} y1={78} x2={124} y2={78} stroke="#9AABBB" strokeWidth={1.2} />
      <Circle cx={126} cy={56} r={2} fill="#7EC8A3" />
    </G>
  );
}

function WindowAc({ fill, paint }: { fill: string; paint: string }) {
  const side = mix(paint, '#1C1A17', 0.16);
  return (
    <G>
      <Rect x={16} y={24} width={136} height={86} fill="#E7E2D8" stroke="#C4BBAE" strokeWidth={5} />
      <Path d="M34 40 H124 V96 H34 Z" fill={fill} stroke={INK} strokeOpacity={0.16} />
      <Path d="M124 40 L140 34 V102 L124 96 Z" fill={side} />
      <Rect x={42} y={48} width={72} height={36} rx={2} fill="#E7EEF2" />
      {[0, 1, 2, 3, 4].map((i) => (
        <Line key={i} x1={46} y1={54 + i * 6} x2={110} y2={54 + i * 6} stroke="#8FA0AE" strokeWidth={1.4} />
      ))}
      <Rect x={16} y={102} width={136} height={6} fill="#C4BBAE" />
    </G>
  );
}

function Tank({ fill, paint }: { fill: string; paint: string }) {
  const cap = mix(paint, '#1C1A17', 0.45);
  return (
    <G>
      <Path d="M62 22 H118 V104 H62 Z" fill={fill} />
      <Ellipse cx={90} cy={104} rx={28} ry={8} fill={mix(paint, '#1C1A17', 0.18)} />
      <Ellipse cx={90} cy={22} rx={28} ry={8} fill={cap} />
      <Circle cx={90} cy={20} r={6} fill="#2A2826" />
      <Circle cx={76} cy={18} r={2.6} fill={BRASS} />
      <Circle cx={104} cy={18} r={2.6} fill={BRASS} />
      <Circle cx={116} cy={58} r={3.6} fill={BRASS} />
      <Circle cx={116} cy={88} r={3.2} fill={BRASS} />
    </G>
  );
}

function Instant({ fill, paint }: { fill: string; paint: string }) {
  return (
    <G>
      <Rect x={40} y={28} width={100} height={62} rx={8} fill={fill} stroke={INK} strokeOpacity={0.2} />
      <Rect x={52} y={40} width={36} height={16} rx={3} fill="#E7EEF2" />
      <Circle cx={118} cy={48} r={3} fill="#7EC8A3" />
      {[0, 1, 2].map((i) => (
        <Line key={i} x1={54} y1={66 + i * 6} x2={124} y2={66 + i * 6} stroke={mix(paint, '#1C1A17', 0.25)} strokeWidth={1.4} />
      ))}
      <Rect x={82} y={90} width={8} height={16} rx={2} fill={BRASS} />
    </G>
  );
}

function Appliance({ fill, paint }: { fill: string; paint: string }) {
  const base = mix(paint, '#1C1A17', 0.28);
  return (
    <G>
      <Rect x={36} y={36} width={108} height={68} rx={14} fill={fill} stroke={INK} strokeOpacity={0.18} />
      <Rect x={48} y={44} width={84} height={18} rx={4} fill={METAL} />
      <Rect x={56} y={48} width={28} height={10} rx={2} fill="#5C584F" />
      <Rect x={92} y={48} width={28} height={10} rx={2} fill="#5C584F" />
      <Rect x={36} y={86} width={108} height={16} rx={6} fill={base} />
      <Rect x={128} y={58} width={16} height={6} rx={3} fill="#6E6A63" />
      <Circle cx={122} cy={92} r={5} fill="#6E6A63" />
    </G>
  );
}

function Fan({ paint }: { paint: string }) {
  const cx = 96;
  const cy = 52;
  return (
    <G>
      <Ellipse cx={96} cy={108} rx={28} ry={7} fill={mix(paint, '#1C1A17', 0.25)} />
      <Rect x={92} y={78} width={8} height={28} rx={3} fill={paint} />
      {[0, 120, 240].map((angle) => (
        <Ellipse
          key={angle}
          cx={cx}
          cy={cy - 14}
          rx={5}
          ry={14}
          fill="#D9D3C8"
          transform={`rotate(${angle} ${cx} ${cy})`}
        />
      ))}
      <Circle cx={cx} cy={cy} r={28} fill="none" stroke={paint} strokeWidth={7} />
      <Circle cx={cx} cy={cy} r={28} fill="none" stroke={INK} strokeOpacity={0.2} strokeWidth={1.2} />
      <Circle cx={cx} cy={cy} r={5} fill={INK} />
    </G>
  );
}

function Washer({ fill, paint }: { fill: string; paint: string }) {
  const panel = mix(paint, '#ffffff', 0.32);
  return (
    <G>
      <Rect x={46} y={16} width={88} height={96} rx={8} fill={fill} stroke={INK} strokeOpacity={0.18} />
      <Path d="M46 24 H134 V38 H46 Z" fill={panel} />
      <Circle cx={90} cy={72} r={24} fill="#E7EEF2" stroke={mix(paint, '#1C1A17', 0.38)} strokeWidth={5} />
      <Circle cx={90} cy={72} r={10} fill="#C5D0D8" />
      <Circle cx={64} cy={30} r={2.4} fill="#7EC8A3" />
      <Circle cx={74} cy={30} r={2.4} fill={INK} opacity={0.35} />
    </G>
  );
}

export function VehicleArt({
  type,
  bodyStyle,
  paint,
  size,
}: {
  type: AssetType;
  bodyStyle?: string | null;
  paint?: string | null;
  size: number;
}) {
  const body = bodyStyle || defaultBody(type) || 'sedan';
  const color = paint || defaultPaint(type);
  const id = `paint-${type}-${body}-${color.replace('#', '')}`;
  const fill = `url(#${id})`;
  return (
    <Svg width={size} height={size} viewBox="0 0 180 124">
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={mix(color, '#ffffff', 0.5)} />
          <Stop offset="0.45" stopColor={color} />
          <Stop offset="1" stopColor={mix(color, '#1C1A17', 0.28)} />
        </LinearGradient>
      </Defs>
      <Ellipse cx={90} cy={114} rx={62} ry={5} fill={INK} opacity={0.08} />
      {type === 'car' ? <Car paint={color} body={body} fill={fill} /> : null}
      {type === 'bike' ? <Bike paint={color} body={body} /> : null}
      {type === 'motorcycle' && body === 'cub' ? <Cub fill={fill} paint={color} /> : null}
      {type === 'motorcycle' && body === 'sport' ? <SportBike fill={fill} paint={color} /> : null}
      {type === 'motorcycle' && body !== 'cub' && body !== 'sport' ? <Scooter fill={fill} paint={color} /> : null}
      {type === 'ac' && body === 'window' ? <WindowAc fill={fill} paint={color} /> : null}
      {type === 'ac' && body !== 'window' ? <CentralAc fill={fill} paint={color} /> : null}
      {type === 'water_heater' && body === 'instant' ? <Instant fill={fill} paint={color} /> : null}
      {type === 'water_heater' && body !== 'instant' ? <Tank fill={fill} paint={color} /> : null}
      {type === 'other' && body === 'fan' ? <Fan paint={color} /> : null}
      {type === 'other' && body === 'washer' ? <Washer fill={fill} paint={color} /> : null}
      {type === 'other' && body !== 'fan' && body !== 'washer' ? <Appliance fill={fill} paint={color} /> : null}
    </Svg>
  );
}
