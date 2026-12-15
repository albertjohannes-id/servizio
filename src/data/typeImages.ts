import { ImageSourcePropType } from 'react-native';
import { AssetType } from '../domain/types';

export const TYPE_IMAGES: Record<AssetType, ImageSourcePropType> = {
  car: require('../../assets/types/type-car.png'),
  motorcycle: require('../../assets/types/type-motorcycle.png'),
  bike: require('../../assets/types/type-bike.png'),
  ac: require('../../assets/types/type-ac.png'),
  water_heater: require('../../assets/types/type-water-heater.png'),
  other: require('../../assets/types/type-other.png'),
};

/** Same studio look as the originals, one photo per body that is not the default. */
export const BODY_IMAGES: Record<string, ImageSourcePropType> = {
  suv: require('../../assets/types/variants/car-suv.png'),
  mpv: require('../../assets/types/variants/car-mpv.png'),
  hatchback: require('../../assets/types/variants/car-hatchback.png'),
  pickup: require('../../assets/types/variants/car-pickup.png'),
  cub: require('../../assets/types/variants/moto-cub.png'),
  sport: require('../../assets/types/variants/moto-sport.png'),
  folding: require('../../assets/types/variants/bike-folding.png'),
  road: require('../../assets/types/variants/bike-road.png'),
  gravel: require('../../assets/types/variants/bike-gravel.png'),
  mtb: require('../../assets/types/variants/bike-mtb.png'),
  window: require('../../assets/types/variants/ac-window.png'),
  instant: require('../../assets/types/variants/heater-instant.png'),
  fan: require('../../assets/types/variants/other-fan.png'),
  washer: require('../../assets/types/variants/other-washer.png'),
};
