import { useEffect, useRef, useState } from "react";
import styles from "./DeleteMission.module.css";

type Props = {
  name: string;
  onDelete: () => void;
};

export function DeleteMission({ name, onDelete }: Props) {
  const [confirming, setConfirming] = useState(false);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const deleteRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);

  useEffect(() => {
    if (confirming) {
      cancelRef.current?.focus();
    } else if (restoreFocus.current) {
      deleteRef.current?.focus();
      restoreFocus.current = false;
    }
  }, [confirming]);

  function cancel() {
    restoreFocus.current = true;
    setConfirming(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && confirming) {
      cancel();
    }
  }

  return (
    <div className={styles.wrapper} onKeyDown={handleKeyDown}>
      {confirming ? (
        <>
          <p className={styles.question}>
            Delete "{name}"? This can't be undone.
          </p>
          <button className={styles.confirm} type="button" onClick={onDelete}>
            Delete
          </button>
          <button
            ref={cancelRef}
            className={styles.cancel}
            type="button"
            onClick={cancel}
          >
            Cancel
          </button>
        </>
      ) : (
        <button
          ref={deleteRef}
          className={styles.trigger}
          type="button"
          onClick={() => setConfirming(true)}
        >
          Delete mission
        </button>
      )}
    </div>
  );
}
