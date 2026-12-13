import { useInlineConfirm } from "../../../../hooks/useInlineConfirm";
import type { Waypoint } from "../../types";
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
  const { isOpen, open, cancel, handleKeyDown, triggerRef, cancelRef } =
    useInlineConfirm();
  const number = index + 1;

  return (
    <li onKeyDown={handleKeyDown}>
      {isOpen ? (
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
            ref={triggerRef}
            className={styles.remove}
            type="button"
            onClick={open}
            aria-label={`Delete waypoint ${number}`}
          >
            Delete
          </button>
        </div>
      )}
    </li>
  );
}
