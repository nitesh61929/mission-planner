import { useState } from "react";
import type { Waypoint } from "../types";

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
        <div>
          <p>Delete this waypoint?</p>
          <button type="button" onClick={() => onDelete(waypoint.id)}>
            Delete
          </button>
          <button type="button" onClick={() => setConfirming(false)}>
            Cancel
          </button>
        </div>
      ) : (
        <div>
          <button
            type="button"
            onClick={() => onSelect(waypoint.id)}
            aria-current={isSelected ? "true" : undefined}
          >
            {number} · {waypoint.position.lat.toFixed(4)},{" "}
            {waypoint.position.lng.toFixed(4)}
          </button>
          <button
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
