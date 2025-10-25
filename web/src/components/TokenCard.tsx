import Link from "next/link";
import { Button } from "@/src/components/ui/button";

export function TokenCard({ 
  token,
  onViewDetails
}: { 
  token: { 
    id: bigint; 
    name: string; 
    balance?: bigint; 
    totalSupply?: bigint;
    parentId?: bigint;
  };
  onViewDetails?: () => void;
}) {
  return (
    <div className="surface flex flex-col">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">
          {token.name || `Token #${token.id.toString()}`}
        </h3>
      </div>
      {token.balance !== undefined && token.totalSupply !== undefined && (
        <div className="mb-4 text-sm text-slate-700">
          <span className="text-slate-500">Balance:</span> 
          <span className="ml-2 font-medium">{token.balance.toString()}/{token.totalSupply.toString()}</span>
        </div>
      )}
      {token.parentId !== undefined && token.parentId !== BigInt(0) && (
        <div className="mb-4 text-xs text-slate-500">Parent: {token.parentId.toString()}</div>
      )}
      <div className="mt-auto flex flex-col gap-2">
        <Button onClick={onViewDetails} className="w-full">Ver detalles</Button>
        <Link href={`/tokens/${token.id.toString()}/transfer`} className="w-full">
          <Button className="w-full bg-slate-600 hover:bg-slate-500">Transferir</Button>
        </Link>
      </div>
    </div>
  );
}
