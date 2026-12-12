import { useReducer } from "react";
import { missionReducer, type MissionState } from "./missionReducer";
import { isDirty } from "./isDirty";
import { loadMissions, saveMissions } from "../storage/missionStorage";
import { createId } from "../../../utils/createId";
import type { Mission, Position } from "../types";

function createInitialState(): MissionState {
  return {
    missions: loadMissions(),
    draft: null,
    selectedMissionId: null,
    selectedWaypointId: null,
    saveError: null,
  };
}

export function useMissionEditorState() {
  const [state, dispatch] = useReducer(
    missionReducer,
    undefined,
    createInitialState,
  );

  const missions = [...state.missions].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
  const dirty = isDirty(state);

  function createMission(name: string): boolean {
    const mission: Mission = {
      id: createId(),
      name,
      createdAt: new Date().toISOString(),
      waypoints: [],
    };
    if (!saveMissions([...loadMissions(), mission])) {
      dispatch({ type: "saveFailed", message: "Couldn't create the mission." });
      return false;
    }
    dispatch({ type: "missionCreated", mission });
    return true;
  }

  function selectMission(missionId: string) {
    dispatch({ type: "missionSelected", missionId });
  }

  function addWaypoint(position: Position) {
    dispatch({
      type: "waypointAdded",
      waypoint: { id: createId(), position },
    });
  }

  function moveWaypoint(waypointId: string, position: Position) {
    dispatch({ type: "waypointMoved", waypointId, position });
  }

  function deleteWaypoint(waypointId: string) {
    dispatch({ type: "waypointDeleted", waypointId });
  }

  function selectWaypoint(waypointId: string | null) {
    dispatch({ type: "waypointSelected", waypointId });
  }

  function reset() {
    dispatch({ type: "changesReset" });
  }

  function save() {
    const draft = state.draft;
    if (!draft) return;
    const stored = loadMissions();
    const next = stored.some((m) => m.id === draft.id)
      ? stored.map((m) => (m.id === draft.id ? draft : m))
      : [...stored, draft];
    if (saveMissions(next)) {
      dispatch({ type: "missionSaved" });
    } else {
      dispatch({
        type: "saveFailed",
        message: "Couldn't save. Your changes are still here, try again.",
      });
    }
  }

  function closeMission() {
    dispatch({ type: "missionClosed" });
  }

  function renameMission(name: string) {
    dispatch({ type: "missionRenamed", name });
  }

  function deleteMission(missionId: string) {
    const next = loadMissions().filter((m) => m.id !== missionId);
    if (!saveMissions(next)) {
      dispatch({ type: "saveFailed", message: "Couldn't delete the mission." });
      return;
    }
    dispatch({ type: "missionDeleted", missionId });
  }

  return {
    missions,
    draft: state.draft,
    selectedMissionId: state.selectedMissionId,
    selectedWaypointId: state.selectedWaypointId,
    saveError: state.saveError,
    isDirty: dirty,
    createMission,
    selectMission,
    addWaypoint,
    moveWaypoint,
    deleteWaypoint,
    selectWaypoint,
    reset,
    save,
    closeMission,
    renameMission,
    deleteMission,
  };
}
