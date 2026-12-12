import type { ReactNode } from "react";
import { useMissionEditorState } from "./useMissionEditorState";
import { MissionEditorContext } from "./MissionEditorContext";

export function MissionEditorProvider({ children }: { children: ReactNode }) {
  const editor = useMissionEditorState();
  return (
    <MissionEditorContext.Provider value={editor}>
      {children}
    </MissionEditorContext.Provider>
  );
}
