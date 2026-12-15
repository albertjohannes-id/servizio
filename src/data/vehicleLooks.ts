import { AssetType } from '../domain/types';
import { Dictionary } from '../i18n/strings';

export const CAR_BODIES = ['sedan', 'suv', 'mpv', 'hatchback', 'pickup'] as const;
export const BIKE_BODIES = ['city', 'folding', 'road', 'gravel', 'mtb'] as const;

const BODIES: Record<AssetType, readonly string[]> = {
  car: CAR_BODIES,
  motorcycle: ['scooter', 'cub', 'sport'],
  bike: BIKE_BODIES,
  ac: ['central', 'window'],
  water_heater: ['tank', 'instant'],
  other: ['appliance', 'fan', 'washer'],
};

export const PAINTS: { id: string; hex: string }[] = [
  { id: 'cream', hex: '#E4D2B8' },
  { id: 'white', hex: '#F7F4EE' },
  { id: 'silver', hex: '#C5C1B8' },
  { id: 'black', hex: '#2A2826' },
  { id: 'red', hex: '#A33B32' },
  { id: 'blue', hex: '#3E6A94' },
  { id: 'green', hex: '#6E8B62' },
  { id: 'yellow', hex: '#E2B34A' },
  { id: 'orange', hex: '#D4783A' },
];

export function bodiesFor(type: AssetType): readonly string[] {
  return BODIES[type] ?? [];
}

export function defaultBody(type: AssetType): string | null {
  return BODIES[type]?.[0] ?? null;
}

export function defaultPaint(type: AssetType): string {
  if (type === 'bike') return '#7E9A74';
  if (type === 'ac') return '#F4F6F8';
  return '#E4D2B8';
}

/** The original photo stays until the shape or the color actually changes. */
export function usesCustomArt(
  type: AssetType,
  bodyStyle?: string | null,
  paint?: string | null
): boolean {
  const fallback = defaultBody(type);
  if (!fallback) return false;
  const body = bodyStyle || fallback;
  return body !== fallback || !!paint;
}

const BODY_KEYS: Record<string, keyof Dictionary> = {
  sedan: 'carSedan',
  suv: 'carSuv',
  mpv: 'carMpv',
  hatchback: 'carHatch',
  pickup: 'carPickup',
  scooter: 'motoScooter',
  cub: 'motoCub',
  sport: 'motoSport',
  city: 'bikeCity',
  folding: 'bikeFolding',
  road: 'bikeRoad',
  gravel: 'bikeGravel',
  mtb: 'bikeMtb',
  central: 'acCentral',
  window: 'acWindow',
  tank: 'heaterTank',
  instant: 'heaterInstant',
  appliance: 'otherAppliance',
  fan: 'otherFan',
  washer: 'otherWasher',
};

export function bodyLabel(body: string, t: Dictionary): string {
  const key = BODY_KEYS[body];
  return key ? String(t[key]) : body;
}
