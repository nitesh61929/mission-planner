import type { Mission, Waypoint } from "../types";

const STORAGE_KEY = "missions:v1";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isWaypoint(value: unknown): value is Waypoint {
  if (!isRecord(value) || typeof value.id !== "string") return false;
  const position = value.position;
  return (
    isRecord(position) &&
    typeof position.lng === "number" &&
    typeof position.lat === "number" &&
    Number.isFinite(position.lng) &&
    Number.isFinite(position.lat) &&
    Math.abs(position.lat) <= 90
  );
}

function isMission(value: unknown): value is Mission {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.createdAt === "string" &&
    Array.isArray(value.waypoints) &&
    value.waypoints.every(isWaypoint)
  );
}

export function loadMissions(): Mission[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isMission) : [];
  } catch {
    return [];
  }
}

export function saveMissions(missions: Mission[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(missions));
    return true;
  } catch {
    return false;
  }
}
