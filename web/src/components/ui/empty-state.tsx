import * as React from "react";

export function EmptyState({ icon: Icon, title, subtitle, action }: { icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; title: string; subtitle: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-10 text-center">
      <Icon className="mx-auto h-10 w-10 text-zinc-600" />
      <h3 className="mt-4 text-zinc-100 font-medium">{title}</h3>
      <p className="mt-1 text-zinc-400 text-sm">{subtitle}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
