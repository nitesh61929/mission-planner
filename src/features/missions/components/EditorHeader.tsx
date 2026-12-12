import styles from "./EditorHeader.module.css";

type Props = {
  name: string;
  isDirty: boolean;
  saveError: string | null;
  onSave: () => void;
  onReset: () => void;
  onBack: () => void;
};

export function EditorHeader({
  name,
  isDirty,
  saveError,
  onSave,
  onReset,
  onBack,
}: Props) {
  return (
    <header className={styles.header}>
      <button className={styles.back} type="button" onClick={onBack}>
        ← Back to missions
      </button>
      <h2 className={styles.name}>{name}</h2>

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
          onClick={onSave}
          disabled={!isDirty}
        >
          Save
        </button>
        <button
          className={styles.reset}
          type="button"
          onClick={onReset}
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
