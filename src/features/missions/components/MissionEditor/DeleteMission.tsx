import { useInlineConfirm } from "../../../../hooks/useInlineConfirm";
import styles from "./DeleteMission.module.css";

type Props = {
  name: string;
  onDelete: () => void;
};

export function DeleteMission({ name, onDelete }: Props) {
  const { isOpen, open, cancel, handleKeyDown, triggerRef, cancelRef } =
    useInlineConfirm();

  return (
    <div className={styles.wrapper} onKeyDown={handleKeyDown}>
      {isOpen ? (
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
          ref={triggerRef}
          className={styles.trigger}
          type="button"
          onClick={open}
        >
          Delete mission
        </button>
      )}
    </div>
  );
}
