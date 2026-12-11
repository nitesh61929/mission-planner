// randomUUID needs a secure context (HTTPS or localhost)
export function createId(): string {
  if (crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}
