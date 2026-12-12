import { useEffect, useRef, useState } from "react";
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
  const cancelRef = useRef<HTMLButtonElement>(null);
  const removeRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  const number = index + 1;

  useEffect(() => {
    if (confirming) {
      cancelRef.current?.focus();
    } else if (restoreFocus.current) {
      removeRef.current?.focus();
      restoreFocus.current = false;
    }
  }, [confirming]);

  function cancel() {
    restoreFocus.current = true;
    setConfirming(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLLIElement>) {
    if (event.key === "Escape" && confirming) {
      cancel();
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
            ref={cancelRef}
            className={styles.cancel}
            type="button"
            onClick={cancel}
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
            ref={removeRef}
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
