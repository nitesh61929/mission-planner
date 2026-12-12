import { describe, it, expect } from "vitest";
import { missionReducer, type MissionState } from "./missionReducer";
import type { Mission } from "../types";

const mission: Mission = {
  id: "m1",
  name: "Survey",
  createdAt: "2026-01-01T00:00:00.000Z",
  waypoints: [{ id: "w1", position: { lng: 1, lat: 2 } }],
};

const initialState: MissionState = {
  missions: [mission],
  draft: null,
  selectedMissionId: null,
  selectedWaypointId: null,
  saveError: null,
};

// a state where mission m1 is selected and its draft is ready to edit
const editingState = missionReducer(initialState, {
  type: "missionSelected",
  missionId: "m1",
});

describe("missionReducer", () => {
  it("missionSelected copies the saved mission into the draft", () => {
    expect(editingState.selectedMissionId).toBe("m1");
    expect(editingState.draft).toEqual(mission);
    expect(editingState.draft).not.toBe(mission);
    expect(editingState.draft?.waypoints).not.toBe(mission.waypoints);
  });

  it("missionSelected with an unknown id gives no draft", () => {
    const next = missionReducer(initialState, {
      type: "missionSelected",
      missionId: "nope",
    });
    expect(next.draft).toBeNull();
  });

  it("missionCreated adds the mission, selects it and drafts it", () => {
    const created: Mission = { ...mission, id: "m2", waypoints: [] };
    const next = missionReducer(initialState, {
      type: "missionCreated",
      mission: created,
    });
    expect(next.missions).toHaveLength(2);
    expect(next.selectedMissionId).toBe("m2");
    expect(next.draft).toEqual(created);
    expect(initialState.missions).toHaveLength(1);
  });

  it("waypointAdded appends to the draft and selects it, saved data unchanged", () => {
    const next = missionReducer(editingState, {
      type: "waypointAdded",
      waypoint: { id: "w2", position: { lng: 3, lat: 4 } },
    });
    expect(next.draft?.waypoints.map((w) => w.id)).toEqual(["w1", "w2"]);
    expect(next.selectedWaypointId).toBe("w2");
    expect(next.missions[0].waypoints).toHaveLength(1);
  });

  it("waypointAdded does nothing without a draft", () => {
    const next = missionReducer(initialState, {
      type: "waypointAdded",
      waypoint: { id: "w2", position: { lng: 3, lat: 4 } },
    });
    expect(next).toBe(initialState);
  });

  it("waypointMoved changes only that waypoint's position", () => {
    const next = missionReducer(editingState, {
      type: "waypointMoved",
      waypointId: "w1",
      position: { lng: 9, lat: 9 },
    });
    expect(next.draft?.waypoints[0].position).toEqual({ lng: 9, lat: 9 });
    expect(next.missions[0].waypoints[0].position).toEqual({ lng: 1, lat: 2 });
  });

  it("waypointDeleted removes it and clears the selection if it was selected", () => {
    const selected = missionReducer(editingState, {
      type: "waypointSelected",
      waypointId: "w1",
    });
    const next = missionReducer(selected, {
      type: "waypointDeleted",
      waypointId: "w1",
    });
    expect(next.draft?.waypoints).toHaveLength(0);
    expect(next.selectedWaypointId).toBeNull();
  });

  it("waypointDeleted keeps the selection when another waypoint is deleted", () => {
    const withTwo = missionReducer(editingState, {
      type: "waypointAdded",
      waypoint: { id: "w2", position: { lng: 3, lat: 4 } },
    }); // w2 is now selected
    const next = missionReducer(withTwo, {
      type: "waypointDeleted",
      waypointId: "w1",
    });
    expect(next.draft?.waypoints.map((w) => w.id)).toEqual(["w2"]);
    expect(next.selectedWaypointId).toBe("w2");
  });

  it("waypointSelected sets and clears the selection", () => {
    const selected = missionReducer(editingState, {
      type: "waypointSelected",
      waypointId: "w1",
    });
    expect(selected.selectedWaypointId).toBe("w1");
    const cleared = missionReducer(selected, {
      type: "waypointSelected",
      waypointId: null,
    });
    expect(cleared.selectedWaypointId).toBeNull();
  });

  it("changesReset restores the draft from the saved mission", () => {
    const edited = missionReducer(editingState, {
      type: "waypointAdded",
      waypoint: { id: "w2", position: { lng: 3, lat: 4 } },
    });
    const next = missionReducer(edited, { type: "changesReset" });
    expect(next.draft).toEqual(mission);
    expect(next.selectedWaypointId).toBeNull();
  });

  it("missionSaved writes the draft into the saved list", () => {
    const edited = missionReducer(editingState, {
      type: "waypointAdded",
      waypoint: { id: "w2", position: { lng: 3, lat: 4 } },
    });
    const next = missionReducer(edited, { type: "missionSaved" });
    expect(next.missions[0].waypoints).toHaveLength(2);
    expect(next.missions[0]).toEqual(next.draft);
    expect(next.saveError).toBeNull();
  });

  it("saveFailed records the message and selecting a mission clears it", () => {
    const failed = missionReducer(editingState, {
      type: "saveFailed",
      message: "Storage is full",
    });
    expect(failed.saveError).toBe("Storage is full");
    const next = missionReducer(failed, {
      type: "missionSelected",
      missionId: "m1",
    });
    expect(next.saveError).toBeNull();
  });

  it("missionClosed clears the selection and the draft", () => {
    const next = missionReducer(editingState, { type: "missionClosed" });
    expect(next.selectedMissionId).toBeNull();
    expect(next.draft).toBeNull();
    expect(next.missions).toEqual(editingState.missions);
  });

  it("missionRenamed changes the draft name only", () => {
    const next = missionReducer(editingState, {
      type: "missionRenamed",
      name: "New name",
    });

    expect(next.draft?.name).toBe("New name");
    expect(next.missions).toEqual(editingState.missions);
  });

  it("missionDeleted removes the mission and closes the editor", () => {
    const id = editingState.selectedMissionId!;

    const next = missionReducer(editingState, {
      type: "missionDeleted",
      missionId: id,
    });

    expect(next.missions.some((m) => m.id === id)).toBe(false);
    expect(next.draft).toBeNull();
    expect(next.selectedMissionId).toBeNull();
  });
});
