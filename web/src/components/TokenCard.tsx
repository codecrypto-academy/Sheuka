import Link from "next/link";
import { Badge } from "@/src/components/ui/badge";

export function TokenCard({ token }: { token: { id: bigint; name: string; balance?: bigint; parentId?: bigint } }) {
  return (
    <div className="surface transition hover:border-indigo-200 hover:bg-indigo-50">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            {token.name || `Token #${token.id.toString()}`}
          </h3>
          <p className="mt-1 text-xs text-slate-500">ID #{token.id.toString()}</p>
        </div>
        <Badge variant="indigo">Token</Badge>
      </div>
      {token.balance !== undefined && (
        <div className="text-sm text-slate-700">
          <span className="text-slate-500">Balance:</span> {token.balance.toString()}
        </div>
      )}
      {token.parentId && token.parentId !== BigInt(0) && (
        <div className="mt-1 text-xs text-slate-500">Parent: {token.parentId.toString()}</div>
      )}
      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href={`/tokens/${token.id.toString()}`} className="font-medium text-indigo-600 hover:text-indigo-500">
          Ver detalles
        </Link>
        <Link href={`/tokens/${token.id.toString()}/transfer`} className="text-slate-500 hover:text-slate-700">
          Transferir
        </Link>
      </div>
    </div>
  );
}
