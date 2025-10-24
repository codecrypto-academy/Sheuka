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
    <main className="page-shell space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Tokens</h1>
          <p className="text-sm text-slate-600">Gestiona los tokens asociados a tu organización.</p>
        </div>
        <Link
          href="/tokens/create"
          className="inline-flex items-center justify-center rounded-lg border border-indigo-200 bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-200"
        >
          Crear token
        </Link>
      </div>
      {!isConnected ? (
        <div className="surface text-center text-sm text-slate-500">Conecta tu wallet.</div>
      ) : loading ? (
        <div className="surface text-center text-sm text-slate-500">Cargando...</div>
      ) : ids.length === 0 ? (
        <EmptyState
          icon={(props) => (
            <svg {...props} viewBox="0 0 24 24">
              <path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" />
            </svg>
          )}
          title="Sin tokens"
          subtitle="Crea tu primer token para empezar"
          action={
            <Link
              href="/tokens/create"
              className="inline-flex items-center justify-center rounded-lg border border-indigo-200 bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-200"
            >
              Crear token
            </Link>
          }
        />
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
