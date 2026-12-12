import { useState } from "react";
import type { Mission } from "../types";

type Props = {
  missions: Mission[];
  onCreate: (name: string) => void;
  onSelect: (missionId: string) => void;
};

export function MissionList({ missions, onCreate, onSelect }: Props) {
  const [name, setName] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onCreate(trimmed);
    setName("");
  }

  return (
    <div>
      <h2>Missions</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="mission-name">Mission name</label>
        <input
          id="mission-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <button type="submit">Create mission</button>
      </form>

      {missions.length === 0 ? (
        <p>No missions yet. Create one to get started.</p>
      ) : (
        <ul>
          {missions.map((mission) => (
            <li key={mission.id}>
              <button type="button" onClick={() => onSelect(mission.id)}>
                {mission.name} · {mission.waypoints.length} waypoints
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
