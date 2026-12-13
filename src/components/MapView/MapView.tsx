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
  missionId: string | null;
  waypoints: Waypoint[];
  selectedWaypointId: string | null;
  canEdit: boolean;
  onMapClick: (position: Position) => void;
  onWaypointMove: (id: string, position: Position) => void;
  onWaypointSelect: (id: string) => void;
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

function MapMessage() {
  return (
    <div className={styles.message}>
      <p>The map isn't available right now.</p>
      {import.meta.env.DEV && (
        <p className={styles.hint}>
          Check VITE_MAPBOX_TOKEN in .env and restart the dev server.
        </p>
      )}
    </div>
  );
}

export function MapView({
  missionId,
  waypoints,
  selectedWaypointId,
  canEdit,
  onMapClick,
  onWaypointMove,
  onWaypointSelect,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const latest = useRef({
    waypoints,
    canEdit,
    onMapClick,
    onWaypointMove,
    onWaypointSelect,
  });
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState(false);

  useEffect(() => {
    latest.current = {
      waypoints,
      canEdit,
      onMapClick,
      onWaypointMove,
      onWaypointSelect,
    };
  }, [waypoints, canEdit, onMapClick, onWaypointMove, onWaypointSelect]);

  useEffect(() => {
    if (!token) {
      console.error(
        "VITE_MAPBOX_TOKEN is missing. Set it in .env and restart.",
      );
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    mapboxgl.accessToken = token;
    const map = new mapboxgl.Map({
      container,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [0, 20],
      zoom: 2,
      projection: "mercator",
      doubleClickZoom: false,
    });
    map.addControl(new mapboxgl.NavigationControl(), "top-right");

    let loaded = false;
    map.on("load", () => {
      loaded = true;
      setMapLoaded(true);
    });
    map.on("error", (event) => {
      console.error("Map error:", event.error);
      if (!loaded) setMapError(true);
    });
    map.on("click", (event) => {
      if (!latest.current.canEdit) return;
      const { lng, lat } = event.lngLat.wrap();
      latest.current.onMapClick({ lng, lat });
    });
    mapRef.current = map;

    const observer = new ResizeObserver(() => map.resize());
    observer.observe(container);

    return () => {
      observer.disconnect();
      map.remove();
      mapRef.current = null;
      setMapLoaded(false);
      setMapError(false);
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !missionId) return;

    const points = latest.current.waypoints;
    if (points.length === 0) return;

    if (points.length === 1) {
      const { lng, lat } = points[0].position;
      map.jumpTo({ center: [lng, lat], zoom: 12 });
      return;
    }

    const bounds = new mapboxgl.LngLatBounds();
    points.forEach((w) => bounds.extend([w.position.lng, w.position.lat]));
    map.fitBounds(bounds, { padding: 60, maxZoom: 14, duration: 0 });
  }, [missionId]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedWaypointId) return;

    const selected = latest.current.waypoints.find(
      (w) => w.id === selectedWaypointId,
    );
    if (!selected) return;

    const { lng, lat } = selected.position;
    if (map.getBounds()?.contains([lng, lat])) return;

    map.easeTo({ center: [lng, lat] });
  }, [selectedWaypointId]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const markers = waypoints.map((waypoint, index) => {
      const element = document.createElement("div");
      element.className = styles.marker;
      if (waypoint.id === selectedWaypointId) {
        element.classList.add(styles.selected);
      }
      element.textContent = String(index + 1);
      element.setAttribute("aria-label", `Waypoint ${index + 1}`);
      element.addEventListener("click", (event) => {
        event.stopPropagation();
        latest.current.onWaypointSelect(waypoint.id);
      });

      const marker = new mapboxgl.Marker({ element, draggable: canEdit })
        .setLngLat([waypoint.position.lng, waypoint.position.lat])
        .addTo(map);

      marker.on("dragend", () => {
        const { lng, lat } = marker.getLngLat().wrap();
        latest.current.onWaypointMove(waypoint.id, { lng, lat });
      });

      return marker;
    });

    return () => {
      markers.forEach((marker) => marker.remove());
    };
  }, [waypoints, selectedWaypointId, canEdit]);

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

  const hint = !canEdit
    ? "Create or open a mission to add waypoints."
    : waypoints.length === 0
      ? "Click the map to add your first waypoint."
      : null;

  if (!token) {
    return <MapMessage />;
  }

  return (
    <div className={styles.wrapper}>
      <div ref={containerRef} className={styles.map} />
      {hint && <p className={styles.emptyHint}>{hint}</p>}
      {mapError && (
        <div className={styles.overlay}>
          <MapMessage />
        </div>
      )}
    </div>
  );
}
