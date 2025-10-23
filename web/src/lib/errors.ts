export function extractErrorMessage(err: unknown): string {
  if (!err) return "Unknown error";
  if (err instanceof Error) return err.message;
  try {
    const e = err as { error?: { message?: unknown }; data?: { message?: unknown }; message?: unknown };
    if (typeof e?.error?.message === "string") return e.error.message;
    if (typeof e?.data?.message === "string") return e.data.message;
    if (typeof e?.message === "string") return e.message;
  } catch {
    // noop
  }
  return String(err);
}
