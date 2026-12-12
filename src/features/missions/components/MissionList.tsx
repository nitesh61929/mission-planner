import { useRef, useState } from "react";
import { MAX_NAME_LENGTH } from "../types";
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
  const [nameError, setNameError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setNameError(true);
      inputRef.current?.focus();
      return;
    }
    if (onCreate(trimmed)) setName("");
  }

  return (
    <div>
      <h2 className={styles.title}>Missions</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label} htmlFor="mission-name">
          New mission name
        </label>
        <div className={styles.row}>
          <input
            ref={inputRef}
            className={styles.input}
            id="mission-name"
            type="text"
            placeholder="e.g. Harbor survey"
            maxLength={MAX_NAME_LENGTH}
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setNameError(false);
            }}
            aria-invalid={nameError}
            aria-describedby={nameError ? "mission-name-error" : undefined}
          />
          <button className={styles.create} type="submit">
            Create
          </button>
        </div>
        {nameError && (
          <p id="mission-name-error" className={styles.fieldError}>
            Enter a name for the mission.
          </p>
        )}
        {name.length >= MAX_NAME_LENGTH && (
          <p className={styles.limit} role="status">
            {MAX_NAME_LENGTH} character limit reached.
          </p>
        )}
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
                  <span className={styles.arrow} aria-hidden="true">
                    ›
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
