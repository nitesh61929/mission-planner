import { useState } from "react";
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
  const [sheetOpen, setSheetOpen] = useState(true);

  return (
    <div className={styles.app}>
      <aside
        className={
          sheetOpen ? styles.panel : `${styles.panel} ${styles.collapsed}`
        }
      >
        <button
          className={styles.handle}
          type="button"
          aria-expanded={sheetOpen}
          aria-controls="panel-content"
          onClick={() => setSheetOpen((open) => !open)}
        >
          {sheetOpen ? "Hide panel" : "Show panel"}
        </button>
        <div id="panel-content" className={styles.content}>
          <Panel />
        </div>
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
