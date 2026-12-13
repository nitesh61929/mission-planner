import { useEffect, useRef, useState } from "react";
import styles from "./MissionName.module.css";
import { MAX_NAME_LENGTH } from "../../types";

type Props = {
  name: string;
  onRename: (name: string) => void;
};

export function MissionName({ name, onRename }: Props) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const renameRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);

  useEffect(() => {
    if (editing) {
      inputRef.current?.select();
    } else if (restoreFocus.current) {
      renameRef.current?.focus();
      restoreFocus.current = false;
    }
  }, [editing]);

  function startEditing() {
    setValue(name);
    setError(false);
    setEditing(true);
  }

  function stopEditing() {
    restoreFocus.current = true;
    setEditing(false);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) {
      setError(true);
      inputRef.current?.focus();
      return;
    }
    onRename(trimmed);
    stopEditing();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLFormElement>) {
    if (event.key === "Escape") {
      stopEditing();
    }
  }

  if (!editing) {
    return (
      <div className={styles.view}>
        <h2 className={styles.name}>{name}</h2>
        <button
          ref={renameRef}
          className={styles.secondary}
          type="button"
          onClick={startEditing}
        >
          Rename
        </button>
      </div>
    );
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      onKeyDown={handleKeyDown}
    >
      <input
        ref={inputRef}
        className={styles.input}
        type="text"
        aria-label="Mission name"
        maxLength={MAX_NAME_LENGTH}
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          setError(false);
        }}
        aria-invalid={error}
        aria-describedby={error ? "rename-error" : undefined}
      />
      <button className={styles.primary} type="submit">
        Done
      </button>
      <button className={styles.secondary} type="button" onClick={stopEditing}>
        Cancel
      </button>
      {error && (
        <p id="rename-error" className={styles.fieldError}>
          Enter a name for the mission.
        </p>
      )}
      {value.length >= MAX_NAME_LENGTH && (
        <p className={styles.limit} role="status">
          {MAX_NAME_LENGTH} character limit reached.
        </p>
      )}
    </form>
  );
}
