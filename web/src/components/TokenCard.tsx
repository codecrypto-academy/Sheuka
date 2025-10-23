import Link from "next/link";

export function TokenCard({ token }: { token: { id: bigint; name: string; balance?: bigint; parentId?: bigint } }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 hover:border-zinc-700 transition shadow">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-medium text-zinc-100">{token.name || `Token #${token.id.toString()}`}</h3>
        <span className="text-xs text-zinc-400">#{token.id.toString()}</span>
      </div>
      {token.balance !== undefined && (
        <div className="text-sm text-zinc-400">Balance: {token.balance.toString()}</div>
      )}
      {token.parentId && token.parentId !== BigInt(0) && (
        <div className="mt-1 text-xs text-zinc-500">Parent: {token.parentId.toString()}</div>
      )}
      <div className="mt-4 flex gap-2">
        <Link href={`/tokens/${token.id.toString()}`} className="text-sm underline">Ver</Link>
        <Link href={`/tokens/${token.id.toString()}/transfer`} className="text-sm underline">Transferir</Link>
      </div>
    </div>
  );
}
