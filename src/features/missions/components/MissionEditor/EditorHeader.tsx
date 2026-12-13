import { useInlineConfirm } from "../../../../hooks/useInlineConfirm";
import styles from "./EditorHeader.module.css";
import { MissionName } from "./MissionName";
import { useEffect } from "react";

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
  const {
    isOpen: showLeavePrompt,
    open,
    close,
    cancel,
    handleKeyDown,
    triggerRef,
    cancelRef,
  } = useInlineConfirm(isDirty);

  useEffect(() => {
    triggerRef.current?.focus();
  }, [triggerRef]);

  function handleBack() {
    if (isDirty) {
      open();
    } else {
      onBack();
    }
  }

  function handleSave() {
    close();
    onSave();
  }

  function handleReset() {
    close();
    onReset();
  }

  return (
    <>
      <div className={styles.saveBar}>
        <div className={styles.topRow}>
          {showLeavePrompt ? (
            <div className={styles.leave} onKeyDown={handleKeyDown}>
              <p className={styles.leaveText}>Discard unsaved changes?</p>
              <button className={styles.discard} type="button" onClick={onBack}>
                Discard
              </button>
              <button
                ref={cancelRef}
                className={styles.keep}
                type="button"
                onClick={cancel}
              >
                Keep editing
              </button>
            </div>
          ) : (
            <button
              ref={triggerRef}
              className={styles.back}
              type="button"
              onClick={handleBack}
            >
              ← Missions
            </button>
          )}

          <p
            className={`${styles.status} ${isDirty ? styles.unsaved : styles.saved}`}
            aria-live="polite"
          >
            {isDirty ? "Unsaved changes" : "All changes saved"}
          </p>
        </div>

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
      </div>

      <div className={styles.nameRow}>
        <MissionName name={name} onRename={onRename} />
      </div>
    </>
  );
}
