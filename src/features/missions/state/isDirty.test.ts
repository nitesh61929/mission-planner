import { describe, it, expect } from "vitest";
import { missionReducer, type MissionState } from "./missionReducer";
import { isDirty } from "./isDirty";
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

const editingState = missionReducer(initialState, {
  type: "missionSelected",
  missionId: "m1",
});

describe("isDirty", () => {
  it("is false when there is no draft", () => {
    expect(isDirty(initialState)).toBe(false);
  });

  it("is false right after selecting a mission", () => {
    expect(isDirty(editingState)).toBe(false);
  });

  it("is true after adding a waypoint", () => {
    const next = missionReducer(editingState, {
      type: "waypointAdded",
      waypoint: { id: "w2", position: { lng: 3, lat: 4 } },
    });
    expect(isDirty(next)).toBe(true);
  });

  it("is false again after moving a waypoint back to where it was", () => {
    const moved = missionReducer(editingState, {
      type: "waypointMoved",
      waypointId: "w1",
      position: { lng: 9, lat: 9 },
    });
    expect(isDirty(moved)).toBe(true);
    const movedBack = missionReducer(moved, {
      type: "waypointMoved",
      waypointId: "w1",
      position: { lng: 1, lat: 2 },
    });
    expect(isDirty(movedBack)).toBe(false);
  });

  it("is false after saving", () => {
    const edited = missionReducer(editingState, {
      type: "waypointAdded",
      waypoint: { id: "w2", position: { lng: 3, lat: 4 } },
    });
    const saved = missionReducer(edited, { type: "missionSaved" });
    expect(isDirty(saved)).toBe(false);
  });

  it("is false after resetting changes", () => {
    const edited = missionReducer(editingState, {
      type: "waypointAdded",
      waypoint: { id: "w2", position: { lng: 3, lat: 4 } },
    });
    const reset = missionReducer(edited, { type: "changesReset" });
    expect(isDirty(reset)).toBe(false);
  });
});
