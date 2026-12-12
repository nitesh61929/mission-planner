import { useEffect, useRef, useState } from "react";
import styles from "./EditorHeader.module.css";
import { MissionName } from "./MissionName";

type Props = {
  name: string;
  isDirty: boolean;
  saveError: string | null;
  onSave: () => void;
  onReset: () => void;
  onBack: () => void;
  onRename: (name: string) => void;
};

export function EditorHeader({
  name,
  isDirty,
  saveError,
  onSave,
  onReset,
  onBack,
  onRename,
}: Props) {
  const [confirmingLeave, setConfirmingLeave] = useState(false);
  const showLeavePrompt = confirmingLeave && isDirty;

  const keepRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);

  useEffect(() => {
    if (showLeavePrompt) {
      keepRef.current?.focus();
    } else if (restoreFocus.current) {
      backRef.current?.focus();
      restoreFocus.current = false;
    }
  }, [showLeavePrompt]);

  function keepEditing() {
    restoreFocus.current = true;
    setConfirmingLeave(false);
  }

  function handleBack() {
    if (isDirty) {
      setConfirmingLeave(true);
    } else {
      onBack();
    }
  }

  function handleSave() {
    setConfirmingLeave(false);
    onSave();
  }

  function handleReset() {
    setConfirmingLeave(false);
    onReset();
  }

  function handleLeaveKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      keepEditing();
    }
  }

  return (
    <header className={styles.header}>
      {showLeavePrompt ? (
        <div className={styles.leave} onKeyDown={handleLeaveKeyDown}>
          <p className={styles.leaveText}>Discard unsaved changes?</p>
          <button className={styles.discard} type="button" onClick={onBack}>
            Discard
          </button>
          <button
            ref={keepRef}
            className={styles.keep}
            type="button"
            onClick={keepEditing}
          >
            Keep editing
          </button>
        </div>
      ) : (
        <button
          ref={backRef}
          className={styles.back}
          type="button"
          onClick={handleBack}
        >
          ← Back to missions
        </button>
      )}

      <MissionName name={name} onRename={onRename} />

      <p
        className={`${styles.status} ${isDirty ? styles.unsaved : styles.saved}`}
        aria-live="polite"
      >
        {isDirty ? "Unsaved changes" : "All changes saved"}
      </p>

      <div className={styles.actions}>
        <button
          className={styles.save}
          type="button"
          onClick={handleSave}
          disabled={!isDirty}
        >
          Save
        </button>
        <button
          className={styles.reset}
          type="button"
          onClick={handleReset}
          disabled={!isDirty}
        >
          Reset changes
        </button>
      </div>

      {saveError && (
        <p className={styles.error} role="alert">
          {saveError}
        </p>
      )}
    </header>
  );
}
