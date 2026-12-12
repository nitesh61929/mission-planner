import { useState } from "react";
import type { Mission } from "../types";
import styles from "./MissionList.module.css";

type Props = {
  missions: Mission[];
  saveError: string | null;
  onCreate: (name: string) => boolean;
  onSelect: (missionId: string) => void;
};

export function MissionList({
  missions,
  saveError,
  onCreate,
  onSelect,
}: Props) {
  const [name, setName] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    if (onCreate(trimmed)) setName("");
  }

  return (
    <div>
      <h2 className={styles.title}>Missions</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label} htmlFor="mission-name">
          Mission name
        </label>
        <input
          className={styles.input}
          id="mission-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <button className={styles.create} type="submit">
          Create mission
        </button>
      </form>

      {saveError && (
        <p className={styles.error} role="alert">
          {saveError}
        </p>
      )}

      {missions.length === 0 ? (
        <p className={styles.empty}>
          No missions yet. Create one to get started.
        </p>
      ) : (
        <ul className={styles.list}>
          {missions.map((mission) => {
            const count = mission.waypoints.length;
            return (
              <li key={mission.id}>
                <button
                  className={styles.item}
                  type="button"
                  onClick={() => onSelect(mission.id)}
                >
                  <span className={styles.name}>{mission.name}</span>
                  <span className={styles.count}>
                    {count} {count === 1 ? "waypoint" : "waypoints"}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
