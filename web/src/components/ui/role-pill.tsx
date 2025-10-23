export function RolePill({ role }: { role: string }) {
  return (
    <span className="inline-flex items-center rounded-full px-2 py-1 text-xs bg-blue-500/15 text-blue-300">
      {role}
    </span>
  );
}
