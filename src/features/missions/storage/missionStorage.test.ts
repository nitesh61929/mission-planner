import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { loadMissions, saveMissions } from "./missionStorage";
import type { Mission } from "../types";

const KEY = "missions:v1";

const mission: Mission = {
  id: "m1",
  name: "Survey",
  createdAt: "2026-01-01T00:00:00.000Z",
  waypoints: [{ id: "w1", position: { lng: 1, lat: 2 } }],
};

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("loadMissions", () => {
  it("returns an empty list when nothing is stored", () => {
    expect(loadMissions()).toEqual([]);
  });

  it("returns an empty list when the stored text is not valid JSON", () => {
    localStorage.setItem(KEY, "{not json");
    expect(loadMissions()).toEqual([]);
  });

  it("returns an empty list when the stored value is not an array", () => {
    localStorage.setItem(KEY, JSON.stringify({ a: 1 }));
    expect(loadMissions()).toEqual([]);
  });

  it("keeps valid missions and drops invalid entries", () => {
    localStorage.setItem(KEY, JSON.stringify([mission, { id: 7 }]));
    expect(loadMissions()).toEqual([mission]);
  });

  it("skips a mission with a latitude out of range", () => {
    localStorage.setItem(
      "missions:v1",
      JSON.stringify([
        {
          id: "m1",
          name: "Bad data",
          createdAt: "2026-01-01T00:00:00.000Z",
          waypoints: [{ id: "w1", position: { lng: 10, lat: 999 } }],
        },
      ]),
    );

    expect(loadMissions()).toEqual([]);
  });
});

describe("saveMissions", () => {
  it("saves missions so that loadMissions returns them", () => {
    expect(saveMissions([mission])).toBe(true);
    expect(loadMissions()).toEqual([mission]);
  });

  it("returns false when the write fails", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("storage full");
    });
    expect(saveMissions([mission])).toBe(false);
  });
});
