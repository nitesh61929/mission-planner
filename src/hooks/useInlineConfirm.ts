import { useEffect, useRef, useState } from "react";

export function useInlineConfirm(enabled = true) {
  const [confirming, setConfirming] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);

  const isOpen = confirming && enabled;

  useEffect(() => {
    if (isOpen) {
      cancelRef.current?.focus();
    } else if (restoreFocus.current) {
      triggerRef.current?.focus();
      restoreFocus.current = false;
    }
  }, [isOpen]);

  function open() {
    setConfirming(true);
  }

  function close() {
    setConfirming(false);
  }

  function cancel() {
    restoreFocus.current = true;
    close();
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape" && isOpen) {
      cancel();
    }
  }

  return { isOpen, open, close, cancel, handleKeyDown, triggerRef, cancelRef };
}
