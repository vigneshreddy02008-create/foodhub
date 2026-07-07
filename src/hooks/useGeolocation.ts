'use client';

import { useState, useEffect, useCallback } from 'react';
import { calculateDistance } from '@/lib/utils';

interface GeolocationState {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  isLoading: boolean;
  error: string | null;
  isAvailable: boolean;
  city: string;
}

const NYC_COORDS = { lat: 40.7128, lng: -74.006 };

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    latitude: NYC_COORDS.lat,
    longitude: NYC_COORDS.lng,
    accuracy: null,
    isLoading: false,
    error: null,
    isAvailable: false,
    city: 'New York, NY',
  });

  const requestLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      setState((prev) => ({
        ...prev,
        error: 'Geolocation is not supported by your browser',
        isAvailable: false,
        city: 'New York, NY',
      }));
      return;
    }

    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude, accuracy } = position.coords;

        // Try to get city name via reverse geocoding (OpenStreetMap Nominatim, free)
        let city = 'Your Location';
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10`,
            { headers: { 'Accept-Language': 'en' } }
          );
          const data = await res.json();
          if (data.address) {
            const parts = [
              data.address.city ||
                data.address.town ||
                data.address.village ||
                data.address.county,
              data.address.state,
            ].filter(Boolean);
            if (parts.length > 0) city = parts.join(', ');
          }
        } catch {
          city = 'Your Location';
        }

        setState({
          latitude,
          longitude,
          accuracy,
          isLoading: false,
          error: null,
          isAvailable: true,
          city,
        });
      },
      (error) => {
        let message = 'Failed to get location';
        switch (error.code) {
          case error.PERMISSION_DENIED:
            message = 'Location access denied. Using default location.';
            break;
          case error.POSITION_UNAVAILABLE:
            message = 'Location unavailable. Using default location.';
            break;
          case error.TIMEOUT:
            message = 'Location request timed out. Using default location.';
            break;
        }
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: message,
          isAvailable: false,
          latitude: NYC_COORDS.lat,
          longitude: NYC_COORDS.lng,
          city: 'New York, NY',
        }));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // Cache for 5 minutes
      }
    );
  }, []);

  useEffect(() => {
    requestLocation();
  }, [requestLocation]);

  /** Calculate distance from user's location to a point */
  const getDistanceTo = useCallback(
    (lat: number, lng: number): number => {
      return calculateDistance(state.latitude, state.longitude, lat, lng);
    },
    [state.latitude, state.longitude]
  );

  return {
    ...state,
    requestLocation,
    getDistanceTo,
  };
}
