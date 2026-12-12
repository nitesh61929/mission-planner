import styles from "./App.module.css";
import { MapView } from "./components/MapView/MapView";
import { Panel } from "./features/missions/components/Panel";
import { useMissionEditor } from "./features/missions/state/MissionEditorContext";

function App() {
  const {
    draft,
    selectedMissionId,
    selectedWaypointId,
    addWaypoint,
    moveWaypoint,
    selectWaypoint,
  } = useMissionEditor();

  return (
    <div className={styles.app}>
      <aside className={styles.panel}>
        <Panel />
      </aside>
      <main className={styles.map}>
        <MapView
          missionId={selectedMissionId}
          waypoints={draft?.waypoints ?? []}
          selectedWaypointId={selectedWaypointId}
          canEdit={draft !== null}
          onMapClick={addWaypoint}
          onWaypointMove={moveWaypoint}
          onWaypointSelect={selectWaypoint}
        />
      </main>
    </div>
  );
}

export default App;
