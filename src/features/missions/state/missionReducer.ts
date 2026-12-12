import type { Mission, Position, Waypoint } from "../types";

export type MissionState = {
  missions: Mission[];
  draft: Mission | null;
  selectedMissionId: string | null;
  selectedWaypointId: string | null;
  saveError: string | null;
};

export type MissionAction =
  | { type: "missionSelected"; missionId: string }
  | { type: "missionCreated"; mission: Mission }
  | { type: "waypointAdded"; waypoint: Waypoint }
  | { type: "waypointMoved"; id: string; position: Position }
  | { type: "waypointDeleted"; id: string }
  | { type: "waypointSelected"; id: string | null }
  | { type: "changesReset" }
  | { type: "missionSaved" }
  | { type: "saveFailed"; message: string };
