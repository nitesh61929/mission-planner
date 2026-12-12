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
  | { type: "waypointMoved"; waypointId: string; position: Position }
  | { type: "waypointDeleted"; waypointId: string }
  | { type: "waypointSelected"; waypointId: string | null }
  | { type: "changesReset" }
  | { type: "missionSaved" }
  | { type: "saveFailed"; message: string }
  | { type: "missionClosed" }
  | { type: "missionRenamed"; name: string }
  | { type: "missionDeleted"; missionId: string };

export function missionReducer(
  state: MissionState,
  action: MissionAction,
): MissionState {
  switch (action.type) {
    case "missionSelected": {
      const mission = state.missions.find((m) => m.id === action.missionId);
      return {
        ...state,
        selectedMissionId: action.missionId,
        draft: mission
          ? { ...mission, waypoints: [...mission.waypoints] }
          : null,
        selectedWaypointId: null,
        saveError: null,
      };
    }
    case "missionCreated": {
      return {
        ...state,
        missions: [...state.missions, action.mission],
        selectedMissionId: action.mission.id,
        draft: { ...action.mission, waypoints: [...action.mission.waypoints] },
        selectedWaypointId: null,
        saveError: null,
      };
    }
    case "waypointAdded": {
      const draft = state.draft;
      if (!draft) return state;
      return {
        ...state,
        draft: { ...draft, waypoints: [...draft.waypoints, action.waypoint] },
        selectedWaypointId: action.waypoint.id,
      };
    }
    case "waypointMoved": {
      const draft = state.draft;
      if (!draft) return state;
      return {
        ...state,
        draft: {
          ...draft,
          waypoints: draft.waypoints.map((w) =>
            w.id === action.waypointId
              ? { ...w, position: action.position }
              : w,
          ),
        },
      };
    }
    case "waypointDeleted": {
      const draft = state.draft;
      if (!draft) return state;
      return {
        ...state,
        draft: {
          ...draft,
          waypoints: draft.waypoints.filter((w) => w.id !== action.waypointId),
        },
        selectedWaypointId:
          state.selectedWaypointId === action.waypointId
            ? null
            : state.selectedWaypointId,
      };
    }
    case "waypointSelected":
      return { ...state, selectedWaypointId: action.waypointId };
    case "changesReset": {
      const saved = state.missions.find(
        (m) => m.id === state.selectedMissionId,
      );
      return {
        ...state,
        draft: saved ? { ...saved, waypoints: [...saved.waypoints] } : null,
        selectedWaypointId: null,
        saveError: null,
      };
    }
    case "missionSaved": {
      const draft = state.draft;
      if (!draft) return state;
      const saved = { ...draft, waypoints: [...draft.waypoints] };
      return {
        ...state,
        missions: state.missions.map((m) => (m.id === saved.id ? saved : m)),
        saveError: null,
      };
    }
    case "saveFailed":
      return { ...state, saveError: action.message };
    case "missionClosed":
      return {
        ...state,
        selectedMissionId: null,
        draft: null,
        selectedWaypointId: null,
        saveError: null,
      };
    case "missionRenamed": {
      const draft = state.draft;
      if (!draft) return state;
      return {
        ...state,
        draft: { ...draft, name: action.name },
      };
    }
    case "missionDeleted":
      return {
        ...state,
        missions: state.missions.filter((m) => m.id !== action.missionId),
        selectedMissionId: null,
        draft: null,
        selectedWaypointId: null,
        saveError: null,
      };
    default:
      return state;
  }
}
