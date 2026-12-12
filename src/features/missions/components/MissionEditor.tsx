import { useMissionEditor } from "../state/MissionEditorContext";
import { EditorHeader } from "./EditorHeader";
import { WaypointList } from "./WaypointList";

export function MissionEditor() {
  const {
    draft,
    isDirty,
    saveError,
    selectedWaypointId,
    save,
    reset,
    closeMission,
    selectWaypoint,
    deleteWaypoint,
  } = useMissionEditor();

  if (!draft) return null;

  return (
    <div>
      <EditorHeader
        name={draft.name}
        isDirty={isDirty}
        saveError={saveError}
        onSave={save}
        onReset={reset}
        onBack={closeMission}
      />
      <WaypointList
        waypoints={draft.waypoints}
        selectedWaypointId={selectedWaypointId}
        onSelect={selectWaypoint}
        onDelete={deleteWaypoint}
      />
    </div>
  );
}
