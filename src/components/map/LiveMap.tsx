'use client';

import { memo, useEffect, useRef, useState, useCallback } from 'react';
import { Loader2, MapPin } from 'lucide-react';
import L from 'leaflet';

// Fix Leaflet default marker icon issue
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface LiveMapProps {
  restaurantLat: number;
  restaurantLng: number;
  deliveryLat: number;
  deliveryLng: number;
  driverLat?: number;
  driverLng?: number;
  restaurantName: string;
  driverName?: string;
  isDelivered?: boolean;
}

const LiveMapComponent = memo(function LiveMap({
  restaurantLat,
  restaurantLng,
  deliveryLat,
  deliveryLng,
  driverLat: initialDriverLat,
  driverLng: initialDriverLng,
  restaurantName,
  driverName,
  isDelivered,
}: LiveMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const driverMarkerRef = useRef<L.Marker | null>(null);
  const animationRef = useRef<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Compute initial driver position (midpoint if not provided)
  const midLat = (restaurantLat + deliveryLat) / 2;
  const midLng = (restaurantLng + deliveryLng) / 2;
  const startDriverLat = initialDriverLat ?? midLat;
  const startDriverLng = initialDriverLng ?? midLng;

  // Create driver icon
  const createDriverIcon = useCallback(() => {
    return L.divIcon({
      className: 'driver-marker',
      html: `<div style="
        width: 40px; height: 40px; 
        background: linear-gradient(135deg, #E23744, #C62828);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 3px solid white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        font-size: 18px;
        transition: transform 0.3s;
      ">🛵</div>`,
      iconSize: [40, 40],
      iconAnchor: [20, 20],
    });
  }, []);

  // Create restaurant icon
  const createRestaurantIcon = useCallback(() => {
    return L.divIcon({
      className: 'restaurant-marker',
      html: `<div style="
        width: 36px; height: 36px;
        background: linear-gradient(135deg, #FF6B35, #E23744);
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 3px solid white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        font-size: 16px;
      ">🍽️</div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
    });
  }, []);

  // Create delivery icon
  const createDeliveryIcon = useCallback(() => {
    return L.divIcon({
      className: 'delivery-marker',
      html: `<div style="
        width: 36px; height: 36px;
        background: linear-gradient(135deg, #2ECC71, #27AE60);
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 3px solid white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        font-size: 16px;
      ">📍</div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
    });
  }, []);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    // Initialize map
    const map = L.map(mapContainerRef.current, {
      center: [midLat, midLng],
      zoom: 14,
      zoomControl: false,
      attributionControl: false,
    });

    // OpenStreetMap tiles (free, no API key needed)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(map);

    // Add zoom controls to top-left (avoids overlap with delivered badge)
    L.control.zoom({ position: 'topleft' }).addTo(map);

    // Restaurant marker
    L.marker([restaurantLat, restaurantLng], { icon: createRestaurantIcon() })
      .addTo(map)
      .bindPopup(`<b>${restaurantName}</b><br/>Pickup location`);

    // Delivery address marker
    L.marker([deliveryLat, deliveryLng], { icon: createDeliveryIcon() })
      .addTo(map)
      .bindPopup('<b>Your Location</b><br/>Delivery destination');

    // Draw route line
    const routeLine = L.polyline(
      [
        [restaurantLat, restaurantLng],
        [deliveryLat, deliveryLng],
      ],
      {
        color: '#E23744',
        weight: 3,
        opacity: 0.5,
        dashArray: '10, 10',
      }
    ).addTo(map);

    // Driver marker (animated)
    if (!isDelivered) {
      const driverIcon = createDriverIcon();
      const driverMarker = L.marker([startDriverLat, startDriverLng], {
        icon: driverIcon,
        zIndexOffset: 1000,
      })
        .addTo(map)
        .bindPopup(`<b>${driverName || 'Driver'}</b><br/>On the way!`);

      driverMarkerRef.current = driverMarker;

      // Animate driver moving along the route
      const steps = 100;
      let currentStep = 0;
      const latStep = (deliveryLat - restaurantLat) / steps;
      const lngStep = (deliveryLng - restaurantLng) / steps;

      // Start from current position
      const startLat = startDriverLat;
      const startLng = startDriverLng;
      const remainingLatStep = (deliveryLat - startLat) / steps;
      const remainingLngStep = (deliveryLng - startLng) / steps;

      const animateDriver = () => {
        if (currentStep < steps && driverMarkerRef.current) {
          currentStep++;
          const newLat = startLat + remainingLatStep * currentStep;
          const newLng = startLng + remainingLngStep * currentStep;
          driverMarkerRef.current.setLatLng([newLat, newLng]);

          // Smoothly pan map to follow driver
          map.panTo([newLat, newLng], { animate: true, duration: 0.5 });
        }

        if (currentStep < steps) {
          animationRef.current = window.requestAnimationFrame(animateDriver);
        }
      };

      // Start animation after a brief delay
      const timeout = setTimeout(() => {
        animationRef.current = window.requestAnimationFrame(animateDriver);
      }, 1500);

      mapRef.current = map;
      setIsLoaded(true);

      return () => {
        clearTimeout(timeout);
        if (animationRef.current) {
          window.cancelAnimationFrame(animationRef.current);
        }
        map.remove();
        mapRef.current = null;
      };
    }

    // Fit bounds to show both markers
    const bounds = L.latLngBounds(
      [restaurantLat, restaurantLng],
      [deliveryLat, deliveryLng]
    );
    map.fitBounds(bounds, { padding: [50, 50] });

    setIsLoaded(true);
    mapRef.current = map;

    return () => {
      if (animationRef.current) {
        window.cancelAnimationFrame(animationRef.current);
      }
      map.remove();
      mapRef.current = null;
    };
  }, [
    restaurantLat,
    restaurantLng,
    deliveryLat,
    deliveryLng,
    startDriverLat,
    startDriverLng,
    restaurantName,
    driverName,
    isDelivered,
    createRestaurantIcon,
    createDeliveryIcon,
    createDriverIcon,
    midLat,
    midLng,
  ]);

  return (
    <div className="relative rounded-xl overflow-hidden border border-border">
      {/* Loading State */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted/50 z-10">
          <div className="flex flex-col items-center gap-2">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
            <span className="text-xs text-muted-foreground">Loading map...</span>
          </div>
        </div>
      )}

      {/* Map Container */}
      <div ref={mapContainerRef} className="w-full h-[300px] md:h-[400px]" />

      {/* Map Legend */}
      <div className="absolute bottom-3 left-3 glass rounded-lg px-3 py-2 text-xs space-y-1.5 z-[1000]">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#E23744]" />
          <span className="text-muted-foreground">{restaurantName}</span>
        </div>
        {!isDelivered && (
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-gradient-to-br from-[#E23744] to-[#C62828]" />
            <span className="text-muted-foreground">{driverName || 'Driver'}</span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-gradient-to-br from-[#2ECC71] to-[#27AE60]" />
          <span className="text-muted-foreground">Your Location</span>
        </div>
      </div>

      {/* Delivered Badge */}
      {isDelivered && (
        <div className="absolute top-3 right-3 z-[1000] bg-green-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-lg">
          ✅ Delivered
        </div>
      )}
    </div>
  );
});

export { LiveMapComponent as LiveMap };
