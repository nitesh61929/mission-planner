import { useMissionEditor } from "../state/MissionEditorContext";
import { EditorHeader } from "./EditorHeader";

export function MissionEditor() {
  const { draft, isDirty, saveError, save, reset, closeMission } =
    useMissionEditor();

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
      <p>Waypoint list goes here</p>
    </div>
  );
}
