import type { Waypoint } from "../../types";
import { WaypointItem } from "./WaypointItem";
import styles from "./WaypointList.module.css";

type Props = {
  waypoints: Waypoint[];
  selectedWaypointId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
};

export function WaypointList({
  waypoints,
  selectedWaypointId,
  onSelect,
  onDelete,
}: Props) {
  return (
    <section>
      <h3 className={styles.title}>Waypoints</h3>
      {waypoints.length === 0 ? (
        <p className={styles.empty}>
          No waypoints yet. Click the map to add one.
        </p>
      ) : (
        <ol className={styles.list}>
          {waypoints.map((waypoint, index) => (
            <WaypointItem
              key={waypoint.id}
              index={index}
              waypoint={waypoint}
              isSelected={waypoint.id === selectedWaypointId}
              onSelect={onSelect}
              onDelete={onDelete}
            />
          ))}
        </ol>
      )}
    </section>
  );
}
