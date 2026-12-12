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
    <header>
      <button type="button" onClick={onBack}>
        Back
      </button>
      <h2>{name}</h2>

      <p aria-live="polite">
        {isDirty ? "Unsaved changes" : "All changes saved"}
      </p>

      <div>
        <button type="button" onClick={onSave} disabled={!isDirty}>
          Save
        </button>
        <button type="button" onClick={onReset} disabled={!isDirty}>
          Reset changes
        </button>
      </div>

      {saveError && <p role="alert">{saveError}</p>}
    </header>
  );
}
