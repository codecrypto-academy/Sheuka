import * as React from "react";

export function StatusBadge({ status }: { status: "pending"|"approved"|"rejected"|"canceled" }) {
  const map: Record<string, string> = {
    pending: "bg-amber-500/15 text-amber-300",
    approved: "bg-emerald-500/15 text-emerald-300",
    rejected: "bg-rose-500/15 text-rose-300",
    canceled: "bg-rose-500/15 text-rose-300",
  };
  return <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs ${map[status]}`}>{status}</span>;
}
