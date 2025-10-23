"use client";

import { useEffect, useMemo, useState } from "react";
import { useWallet } from "@/src/hooks/useWallet";
import { Web3Service } from "@/src/lib/web3";
import { CONTRACT_CONFIG } from "@/src/contracts/config";
import { StatusBadge } from "@/src/components/ui/status-badge";
import { RolePill } from "@/src/components/ui/role-pill";

export default function Page() {
  const { isConnected, account, chainId, provider } = useWallet();
  const svc = useMemo(() => new Web3Service(provider), [provider]);
  const [role, setRole] = useState<string>("");
  const [status, setStatus] = useState<number | null>(null);

  useEffect(() => {
    const run = async () => {
      if (!isConnected || !account) return;
      if (!CONTRACT_CONFIG.address || CONTRACT_CONFIG.address === "0x0000000000000000000000000000000000000000") return;
      try {
        const info = await svc.getUserInfo(account);
        setRole(info.role);
        setStatus(info.status);
      } catch {}
    };
    void run();
  }, [isConnected, account, svc]);

  return (
    <main className="mx-auto max-w-4xl p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-zinc-100">Profile</h1>
      {!isConnected ? (
        <p className="text-sm text-zinc-400">Conecta tu wallet.</p>
      ) : (
        <>
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 shadow">
            <div className="text-sm text-zinc-400">Wallet</div>
            <div className="mt-1 text-sm text-zinc-200">{account}</div>
            <div className="text-xs text-zinc-400">Chain ID: {chainId ?? "-"}</div>
          </section>
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 shadow">
            <div className="text-sm text-zinc-400">Estado</div>
            <div className="mt-2 flex items-center gap-2">
              {status !== null && <StatusBadge status={status === 0 ? "pending" : status === 1 ? "approved" : status === 2 ? "rejected" : "canceled"} />}
              {role && <RolePill role={role} />}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
