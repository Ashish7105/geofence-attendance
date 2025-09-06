// components/LocationCheck.tsx
import React, { useState, useEffect } from 'react';

interface LocationCheckProps {
  targetLat: number;
  targetLng: number;
  radiusMeters?: number;
  onResult?: (withinRange: boolean) => void;
}

const LocationCheck: React.FC<LocationCheckProps> = ({ targetLat, targetLng, radiusMeters = 100, onResult }) => {
  const [status, setStatus] = useState('Checking location...');
  const [isValid, setIsValid] = useState<boolean | null>(null);

  const toRadians = (deg: number) => (deg * Math.PI) / 180;

  const getDistanceMeters = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371e3; // Earth radius in meters
    const φ1 = toRadians(lat1);
    const φ2 = toRadians(lat2);
    const Δφ = toRadians(lat2 - lat1);
    const Δλ = toRadians(lon2 - lon1);

    const a =
      Math.sin(Δφ / 2) ** 2 +
      Math.cos(φ1) * Math.cos(φ2) *
      Math.sin(Δλ / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  useEffect(() => {
    if (!navigator.geolocation) {
      setStatus('Geolocation is not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const distance = getDistanceMeters(latitude, longitude, targetLat, targetLng);

        const withinRange = distance <= radiusMeters;
        setIsValid(withinRange);
        setStatus(withinRange
          ? `✅ You are within ${radiusMeters}m range.`
          : `❌ You are ${Math.round(distance)}m away.`);

        if (onResult) onResult(withinRange);
      },
      () => setStatus('Unable to retrieve your location.')
    );
  }, [targetLat, targetLng, radiusMeters]);

  return (
    <div style={{ textAlign: 'center' }}>
      <h3>Geo-Fence Status</h3>
      <p>{status}</p>
    </div>
  );
};

export default LocationCheck;
