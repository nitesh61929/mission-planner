import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { MissionEditorProvider } from "./features/missions/state/MissionEditorProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MissionEditorProvider>
      <App />
    </MissionEditorProvider>
  </StrictMode>,
);
