import * as geolib from "geolib";

// Store dispatch address: 5 Woltemade St, Witbank Ext, eMalahleni, 1035.
// Coordinates are an approximate central point for Woltemade St until backend geocoding is added.
export const CHINGU_DISPATCH_ADDRESS = "5 Woltemade St, Witbank Ext, eMalahleni, 1035";
export const CHINGU_DISPATCH_LATITUDE = -25.87635;
export const CHINGU_DISPATCH_LONGITUDE = 29.20104;

export const LOCAL_COURIER_RADIUS_KM = 40;
export const BUYING_CAPACITY_STEP_ZAR = 88.88;
export const BUYING_CAPACITY_RATE_ZAR = 2.56;
export const BUYING_CAPACITY_CAP_ZAR = 80;
export const DISTANCE_WEIGHT_RATE_ZAR = 2.56;

export interface CourierFeeInput {
  subtotal: number;
  weightKg: number;
  deliveryLatitude: number;
  deliveryLongitude: number;
}

export interface CourierFeeResult {
  available: boolean;
  distanceKm: number;
  buyingCapacityFee: number;
  distanceWeightFee: number;
  totalFee: number;
}

const money = (value: number) => Math.round(value * 100) / 100;

export const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
  return geolib.getDistance(
    { latitude: lat1, longitude: lng1 },
    { latitude: lat2, longitude: lng2 }
  ) / 1000;
};

export const calculateBuyingCapacityFee = (subtotal: number): number => {
  if (subtotal <= 0 || Number.isNaN(subtotal)) return 0;

  const uncappedFee = (subtotal / BUYING_CAPACITY_STEP_ZAR) * BUYING_CAPACITY_RATE_ZAR;
  return money(Math.min(uncappedFee, BUYING_CAPACITY_CAP_ZAR));
};

export const calculateCourierFee = ({
  subtotal,
  weightKg,
  deliveryLatitude,
  deliveryLongitude,
}: CourierFeeInput): CourierFeeResult => {
  if (weightKg <= 0 || Number.isNaN(weightKg)) {
    return {
      available: false,
      distanceKm: 0,
      buyingCapacityFee: 0,
      distanceWeightFee: 0,
      totalFee: 0,
    };
  }

  if (
    Number.isNaN(deliveryLatitude) ||
    Number.isNaN(deliveryLongitude) ||
    deliveryLatitude < -90 ||
    deliveryLatitude > 90 ||
    deliveryLongitude < -180 ||
    deliveryLongitude > 180
  ) {
    throw new Error("Invalid delivery coordinates");
  }

  const distanceKm = calculateDistance(
    CHINGU_DISPATCH_LATITUDE,
    CHINGU_DISPATCH_LONGITUDE,
    deliveryLatitude,
    deliveryLongitude
  );

  if (distanceKm > LOCAL_COURIER_RADIUS_KM) {
    return {
      available: false,
      distanceKm: money(distanceKm),
      buyingCapacityFee: 0,
      distanceWeightFee: 0,
      totalFee: 0,
    };
  }

  const buyingCapacityFee = calculateBuyingCapacityFee(subtotal);
  const distanceWeightFee = money(distanceKm * weightKg * DISTANCE_WEIGHT_RATE_ZAR);

  return {
    available: true,
    distanceKm: money(distanceKm),
    buyingCapacityFee,
    distanceWeightFee,
    totalFee: money(buyingCapacityFee + distanceWeightFee),
  };
};

export const getUserLocation = (): Promise<{ latitude: number; longitude: number }> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by your browser"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        reject(new Error(`Unable to retrieve your location: ${error.message}`));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  });
};

export const calculateCourierFeeFromUserLocation = async (
  subtotal: number,
  weightKg: number
): Promise<CourierFeeResult> => {
  const location = await getUserLocation();
  return calculateCourierFee({
    subtotal,
    weightKg,
    deliveryLatitude: location.latitude,
    deliveryLongitude: location.longitude,
  });
};

export default {
  calculateDistance,
  calculateBuyingCapacityFee,
  calculateCourierFee,
  getUserLocation,
  calculateCourierFeeFromUserLocation,
  CHINGU_DISPATCH_ADDRESS,
  CHINGU_DISPATCH_LATITUDE,
  CHINGU_DISPATCH_LONGITUDE,
  LOCAL_COURIER_RADIUS_KM,
  BUYING_CAPACITY_STEP_ZAR,
  BUYING_CAPACITY_RATE_ZAR,
  BUYING_CAPACITY_CAP_ZAR,
  DISTANCE_WEIGHT_RATE_ZAR,
};
