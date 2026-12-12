import { useState } from "react";
import type { Waypoint } from "../types";
import styles from "./WaypointItem.module.css";

type Props = {
  index: number;
  waypoint: Waypoint;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
};

export function WaypointItem({
  index,
  waypoint,
  isSelected,
  onSelect,
  onDelete,
}: Props) {
  const [confirming, setConfirming] = useState(false);
  const number = index + 1;

  function handleKeyDown(event: React.KeyboardEvent<HTMLLIElement>) {
    if (event.key === "Escape" && confirming) {
      setConfirming(false);
    }
  }

  return (
    <li onKeyDown={handleKeyDown}>
      {confirming ? (
        <div className={styles.row}>
          <p className={styles.question}>Delete this waypoint?</p>
          <button
            className={styles.confirm}
            type="button"
            onClick={() => onDelete(waypoint.id)}
          >
            Delete
          </button>
          <button
            className={styles.cancel}
            type="button"
            onClick={() => setConfirming(false)}
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className={styles.row}>
          <button
            className={styles.select}
            type="button"
            onClick={() => onSelect(waypoint.id)}
            aria-current={isSelected ? "true" : undefined}
          >
            <span className={styles.number}>{number}</span>
            <span className={styles.coords}>
              {waypoint.position.lat.toFixed(4)},{" "}
              {waypoint.position.lng.toFixed(4)}
            </span>
          </button>
          <button
            className={styles.remove}
            type="button"
            onClick={() => setConfirming(true)}
            aria-label={`Delete waypoint ${number}`}
          >
            Delete
          </button>
        </div>
      )}
    </li>
  );
}
