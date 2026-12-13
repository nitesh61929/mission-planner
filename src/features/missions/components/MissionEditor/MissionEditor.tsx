import { useEffect } from "react";
import { useMissionEditor } from "../../state/MissionEditorContext";
import { EditorHeader } from "./EditorHeader";
import { WaypointList } from "../Waypoints/WaypointList";
import { DeleteMission } from "./DeleteMission";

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
    renameMission,
    deleteMission,
  } = useMissionEditor();

  useEffect(() => {
    if (!isDirty) return;

    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
    }

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);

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
        onRename={renameMission}
      />
      <WaypointList
        waypoints={draft.waypoints}
        selectedWaypointId={selectedWaypointId}
        onSelect={selectWaypoint}
        onDelete={deleteWaypoint}
      />
      <DeleteMission
        name={draft.name}
        onDelete={() => deleteMission(draft.id)}
      />
    </div>
  );
}
