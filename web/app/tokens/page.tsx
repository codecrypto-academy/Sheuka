"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useWallet } from "@/src/hooks/useWallet";
import { Web3Service } from "@/src/lib/web3";
import { CONTRACT_CONFIG } from "@/src/contracts/config";
import { EmptyState } from "@/src/components/ui/empty-state";
import { TokenCard } from "@/src/components/TokenCard";

export default function Page() {
  const { isConnected, account, provider } = useWallet();
  const svc = useMemo(() => new Web3Service(provider), [provider]);
  const [ids, setIds] = useState<bigint[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const run = async () => {
      if (!isConnected || !account) return;
      if (!CONTRACT_CONFIG.address || CONTRACT_CONFIG.address === "0x0000000000000000000000000000000000000000") return;
      setLoading(true);
      try {
        const tids = await svc.getUserTokens(account);
        setIds(tids);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    void run();
  }, [isConnected, account, svc]);

  return (
    <main className="mx-auto max-w-6xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-zinc-100">Tokens</h1>
        <Link href="/tokens/create" className="rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1 text-sm text-zinc-100">Crear token</Link>
      </div>
      {!isConnected ? (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-10 text-center text-sm text-zinc-400">Conecta tu wallet.</div>
      ) : loading ? (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-10 text-center text-sm text-zinc-400">Cargando...</div>
      ) : ids.length === 0 ? (
        <EmptyState icon={(props) => <svg {...props} viewBox="0 0 24 24"><path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>} title="Sin tokens" subtitle="Crea tu primer token para empezar" action={<Link href="/tokens/create" className="rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1 text-sm text-zinc-100">Crear token</Link>} />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ids.map((id) => (
            <TokenCard key={id.toString()} token={{ id, name: "", balance: undefined, parentId: BigInt(0) }} />
          ))}
        </div>
      )}
    </main>
  );
}
