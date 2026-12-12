import { createContext, useContext } from "react";
import type { useMissionEditorState } from "./useMissionEditorState";

export type MissionEditor = ReturnType<typeof useMissionEditorState>;

export const MissionEditorContext = createContext<MissionEditor | null>(null);

export function useMissionEditor(): MissionEditor {
  const value = useContext(MissionEditorContext);
  if (!value) {
    throw new Error(
      "useMissionEditor must be used inside MissionEditorProvider",
    );
  }
  return value;
}
