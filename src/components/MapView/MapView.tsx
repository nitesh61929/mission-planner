import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import styles from "./MapView.module.css";
import type { Position, Waypoint } from "../../features/missions/types";
import type { Feature, LineString } from "geojson";

const token = import.meta.env.VITE_MAPBOX_TOKEN;

// Mapbox paint properties cannot read CSS variables, so the accent color is repeated here.
const ROUTE_COLOR = "#1f4fd1";

type Props = {
  waypoints: Waypoint[];
  canEdit: boolean;
  onMapClick: (position: Position) => void;
  onWaypointMove: (id: string, position: Position) => void;
};

function toRouteData(waypoints: Waypoint[]): Feature<LineString> {
  return {
    type: "Feature",
    properties: {},
    geometry: {
      type: "LineString",
      coordinates:
        waypoints.length >= 2
          ? waypoints.map((w) => [w.position.lng, w.position.lat])
          : [],
    },
  };
}

export function MapView({
  waypoints,
  canEdit,
  onMapClick,
  onWaypointMove,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const latest = useRef({ canEdit, onMapClick, onWaypointMove });
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    latest.current = { canEdit, onMapClick, onWaypointMove };
  }, [canEdit, onMapClick, onWaypointMove]);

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
      projection: "mercator",
      doubleClickZoom: false,
    });
    map.addControl(new mapboxgl.NavigationControl(), "top-right");
    map.on("load", () => setMapLoaded(true));
    map.on("click", (event) => {
      if (!latest.current.canEdit) return;
      latest.current.onMapClick({
        lng: event.lngLat.lng,
        lat: event.lngLat.lat,
      });
    });
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      setMapLoaded(false);
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const markers = waypoints.map((waypoint, index) => {
      const element = document.createElement("div");
      element.className = styles.marker;
      element.textContent = String(index + 1);
      element.addEventListener("click", (event) => {
        event.stopPropagation();
      });

      const marker = new mapboxgl.Marker({ element, draggable: canEdit })
        .setLngLat([waypoint.position.lng, waypoint.position.lat])
        .addTo(map);

      marker.on("dragend", () => {
        const { lng, lat } = marker.getLngLat();
        latest.current.onWaypointMove(waypoint.id, { lng, lat });
      });

      return marker;
    });

    return () => {
      markers.forEach((marker) => marker.remove());
    };
  }, [waypoints, canEdit]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;

    const data = toRouteData(waypoints);
    const source = map.getSource("route") as mapboxgl.GeoJSONSource | undefined;

    if (source) {
      source.setData(data);
      return;
    }

    map.addSource("route", { type: "geojson", data });
    map.addLayer({
      id: "route-line",
      type: "line",
      source: "route",
      layout: { "line-join": "round", "line-cap": "round" },
      paint: { "line-color": ROUTE_COLOR, "line-width": 4 },
    });
  }, [waypoints, mapLoaded]);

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
