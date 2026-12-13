import { useMissionEditor } from "../state/MissionEditorContext";
import { MissionEditor } from "./MissionEditor/MissionEditor";
import { MissionList } from "./MissionList/MissionList";

export function Panel() {
  const { draft, missions, saveError, createMission, selectMission } =
    useMissionEditor();

  if (!draft) {
    return (
      <MissionList
        missions={missions}
        saveError={saveError}
        onCreate={createMission}
        onSelect={selectMission}
      />
    );
  }

  return <MissionEditor />;
}
