// Try to extract a concise revert reason from common provider error formats
export function extractErrorMessage(err: unknown): string {
  const fallback = "Unknown error";
  if (!err) return fallback;

  function extract(msg: string): string {
    // Common patterns include: "execution reverted: Reason"
    const match = msg.match(/reverted(?::| with reason string)?\s*:?\s*([^\n\r]+)$/i);
    if (match && match[1]) return match[1].trim();
    // Foundry/anvil often embeds reason in quotes
    const quoted = msg.match(/reason\s*[:=]\s*"([^"]+)"/i) || msg.match(/"execution reverted: ([^"]+)"/i);
    if (quoted && quoted[1]) return quoted[1].trim();
    // Trim long JSON-ish blobs
    if (msg.length > 180) return msg.slice(0, 180);
    return msg.trim();
  }

  try {
    if (err instanceof Error) return extract(err.message);
    const e = err as { error?: { message?: unknown }; data?: { message?: unknown }; message?: unknown };
    if (typeof e?.error?.message === "string") return extract(e.error.message);
    if (typeof e?.data?.message === "string") return extract(e.data.message);
    if (typeof e?.message === "string") return extract(e.message);
  } catch {
    // noop
  }
  return fallback;
}
