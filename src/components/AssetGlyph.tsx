import React from 'react';
import { Image } from 'react-native';
import { TYPE_IMAGES } from '../data/typeImages';
import { usesCustomArt } from '../data/vehicleLooks';
import { AssetType } from '../domain/types';
import { VehicleArt } from './VehicleArt';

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
  if (usesCustomArt(type, bodyStyle, paint)) {
    return <VehicleArt type={type} bodyStyle={bodyStyle} paint={paint} size={size} />;
  }
  return (
    <Image
      fadeDuration={0}
      source={TYPE_IMAGES[type]}
      style={{ width: size, height: size }}
      resizeMode="contain"
    />
  );
}
