"use client";

import { useEffect, useRef, useState } from "react";

/* ---------------- MAP STYLES ---------------- */
const lightStyle: google.maps.MapTypeStyle[] = [
  { elementType: "geometry", stylers: [{ color: "#e5e7eb" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#374151" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "road", stylers: [{ color: "#d1d5db" }] },
];

const darkStyle: google.maps.MapTypeStyle[] = [
  { elementType: "geometry", stylers: [{ color: "#18181b" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#a1a1aa" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "road", stylers: [{ color: "#27272a" }] },
];

export default function Map() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!mapRef.current) return;

    const initMap = async () => {
      // 1. Import necessary libraries
      const { Map, InfoWindow } = (await google.maps.importLibrary(
        "maps"
      )) as google.maps.MapsLibrary;
      const { AdvancedMarkerElement } = (await google.maps.importLibrary(
        "marker"
      )) as google.maps.MarkerLibrary;

      const location = { lat: 27.69657169586609, lng: 85.33243979931595 };
      const isDark = document.documentElement.classList.contains("dark");

      // 2. Initialize Map
      const map = new Map(mapRef.current!, {
        center: location,
        zoom: 16, // Zoomed in more so the popup is obvious
        disableDefaultUI: true,
        styles: isDark ? darkStyle : lightStyle,
        mapId: process.env.NEXT_PUBLIC_MAPS_ID,
      });

      // 3. Create the Marker
      const mapMarker = new AdvancedMarkerElement({
        position: location,
        map: map,
        title: "PASS THE EXCELLENCE",
      });


// 2. Create a very small, red styled InfoWindow
const infoWindow = new InfoWindow({
  content: `
    <div style="
      background-color: #ef4444; 
      color: white; 
      padding: 4px 8px; 
      border-radius: 4px; 
      font-family: sans-serif; 
      font-size: 11px; 
      font-weight: 700;
      white-space: nowrap;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    ">
      PASS THE EXCELLENCE
    </div>
  `,
});
      // 5. THE FIX: Open it when the marker is ready
      // Sometimes calling .open() immediately fails if the map hasn't finished its first render
      infoWindow.open({
        anchor: mapMarker,
        map: map,
      });

      // Also add a click listener just in case it gets closed
      mapMarker.addListener("click", () => {
        infoWindow.open({
          anchor: mapMarker,
          map: map,
        });
      });

      setLoaded(true);
    };

    if (!window.google?.maps) {
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=marker&v=beta`;
      script.async = true;
      script.onload = initMap;
      document.body.appendChild(script);
    } else {
      initMap();
    }
  }, []);

  return (
    <div className="group relative h-98 rounded-lg overflow-hidden border-2 border-white dark:border-zinc-800 shadow-xl">
      {!loaded && (
        <div className="absolute inset-0 bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
      )}
      <div
        ref={mapRef}
        className="relative w-full h-full  opacity-100 transition-all duration-700"
      />
    </div>
  );
}
