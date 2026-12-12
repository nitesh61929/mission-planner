import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import styles from "./MapView.module.css";
import type { Waypoint } from "../../features/missions/types";

const token = import.meta.env.VITE_MAPBOX_TOKEN;

type Props = {
  waypoints: Waypoint[];
};

export function MapView({ waypoints }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!token) {
      console.error(
        "VITE_MAPBOX_TOKEN is missing. Set it in .env and restart.",
      );
      return;
    }
    if (!containerRef.current) return;

    mapboxgl.accessToken = token;
    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [0, 20],
      zoom: 2,
    });
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const markers = waypoints.map((waypoint, index) => {
      const element = document.createElement("div");
      element.className = styles.marker;
      element.textContent = String(index + 1);
      return new mapboxgl.Marker({ element })
        .setLngLat([waypoint.position.lng, waypoint.position.lat])
        .addTo(map);
    });

    return () => {
      markers.forEach((marker) => marker.remove());
    };
  }, [waypoints]);

  if (!token) {
    return (
      <div className={styles.message}>
        <p>The map isn't available right now.</p>
        {import.meta.env.DEV && (
          <p className={styles.hint}>
            Set VITE_MAPBOX_TOKEN in .env and restart the dev server.
          </p>
        )}
      </div>
    );
  }

  return <div ref={containerRef} className={styles.map} />;
}
