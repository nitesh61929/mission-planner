import type { MissionState } from "./missionReducer";

export function isDirty(state: MissionState): boolean {
  const { draft, missions } = state;
  if (!draft) return false;

  const saved = missions.find((m) => m.id === draft.id);
  if (!saved) return false;

  return JSON.stringify(draft) !== JSON.stringify(saved);
}
