import React, { useEffect, useId, useState } from 'react';
import { Image, View } from 'react-native';
import { BODY_IMAGES, TYPE_IMAGES } from '../data/typeImages';
import { defaultBody } from '../data/vehicleLooks';
import { AssetType } from '../domain/types';

/** Keep the studio photo and lay the chosen paint over its shading. */
function hostOf(node: HTMLElement): HTMLElement {
  return node.querySelector('img')?.parentElement ?? node;
}

function maskOf(src: string): string {
  return src ? `url("${src}")` : '';
}

function applyPaint(node: HTMLElement, paint: string) {
  const host = hostOf(node);
  const img = host.querySelector('img');
  if (!img) return;
  host.style.position = 'relative';
  let veil = host.querySelector<HTMLElement>('[data-paint]');
  if (!veil) {
    veil = document.createElement('div');
    veil.dataset.paint = '1';
    veil.style.position = 'absolute';
    veil.style.inset = '0';
    veil.style.pointerEvents = 'none';
    host.appendChild(veil);
  }
  const mask = maskOf(img.currentSrc || img.src || '');
  const n = paint.replace('#', '');
  const v = Math.max(parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)) / 255;
  veil.style.mixBlendMode = v < 0.35 ? 'multiply' : 'color';
  veil.style.background = paint;
  veil.style.webkitMaskImage = mask;
  veil.style.maskImage = mask;
  veil.style.webkitMaskSize = 'contain';
  veil.style.maskSize = 'contain';
  veil.style.webkitMaskRepeat = 'no-repeat';
  veil.style.maskRepeat = 'no-repeat';
  veil.style.webkitMaskPosition = 'center';
  veil.style.maskPosition = 'center';
}

function clearPaint(node: HTMLElement) {
  const host = hostOf(node);
  host.style.background = '';
  host.style.webkitMaskImage = '';
  host.style.maskImage = '';
  host.querySelector('[data-paint]')?.remove();
  const img = host.querySelector('img');
  if (img) img.style.mixBlendMode = '';
}

export function AssetGlyph({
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
  const body = bodyStyle || defaultBody(type);
  const source = (body && BODY_IMAGES[body]) || TYPE_IMAGES[type];
  const id = useId().replace(/:/g, '');
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const node = document.getElementById(id);
    if (!node) return;
    if (paint) applyPaint(node, paint);
    else clearPaint(node);
  }, [paint, id, tick, body]);
  return (
    <View nativeID={id} style={{ width: size, height: size }}>
      <Image
        fadeDuration={0}
        source={source}
        style={{ width: size, height: size }}
        resizeMode="contain"
        onLoad={() => setTick((n) => n + 1)}
      />
    </View>
  );
}
