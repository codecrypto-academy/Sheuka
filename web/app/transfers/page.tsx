"use client";

import { useCallback, useEffect, useState } from "react";
import { useWallet } from "@/src/hooks/useWallet";
import { Web3Service } from "@/src/lib/web3";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { transferStatusLabel, transferStatusVariant } from "@/src/lib/status";
import { useToast } from "@/src/components/ui/toast";
import { Spinner } from "@/src/components/ui/spinner";
import { extractErrorMessage } from "@/src/lib/errors";

export default function Page() {
  const { isConnected, account, provider } = useWallet();
  const [ids, setIds] = useState<bigint[]>([]);
  type TransferDetails = {
    id: bigint;
    from: string;
    to: string;
    tokenId: bigint;
    dateCreated: bigint;
    amount: bigint;
    status: number;
  };
  const [details, setDetails] = useState<Record<string, TransferDetails>>({});
  const [msg, setMsg] = useState("");
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const { show } = useToast();

  const load = useCallback(async () => {
    if (!isConnected || !account) return;
    try {
      const svc = new Web3Service(provider);
      const res = await svc.getUserTransfers(account);
      setIds(res);
      const next: Record<string, TransferDetails> = {};
      for (const id of res) {
        try {
          const raw = await svc.getTransfer(Number(id));
          next[id.toString()] = {
            id: raw.id as bigint,
            from: raw.from as string,
            to: raw.to as string,
            tokenId: raw.tokenId as bigint,
            dateCreated: raw.dateCreated as bigint,
            amount: raw.amount as bigint,
            status: Number(raw.status)
          };
        } catch {
          // ignore individual failures
        }
      }
      setDetails(next);
    } catch {
      // ignore
    }
  }, [isConnected, account, provider]);

  useEffect(() => {
    void load();
  }, [load]);

  const act = async (id: bigint, type: "accept" | "reject") => {
    try {
      setLoadingId(id.toString());
      setMsg("Submitting...");
      const svc = new Web3Service(provider);
      if (type === "accept") await svc.acceptTransfer(Number(id));
      else await svc.rejectTransfer(Number(id));
      setMsg("Done.");
      show(type === "accept" ? "Transfer accepted" : "Transfer rejected", "success");
      await load();
    } catch (e) {
      const m = extractErrorMessage(e);
      setMsg(m);
      show(m, "error");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <main className="mx-auto max-w-6xl p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-zinc-100">Transfers</h1>
      {!isConnected ? (
        <p className="text-sm">Connect your wallet to view transfers.</p>
      ) : (
        <div className="space-y-6">
          <section>
            <h2 className="mb-2 text-lg font-medium text-zinc-100">Pending</h2>
            <div className="space-y-2">
              {ids.filter((i) => details[i.toString()]?.status === 0).length === 0 ? (
                <p className="text-sm text-zinc-400">No pending transfers.</p>
              ) : (
                ids.filter((i) => details[i.toString()]?.status === 0).map((id) => {
                  const d = details[id.toString()];
                  return (
                    <div key={id.toString()} className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 shadow">
                      <div className="flex flex-col">
                        <span className="text-sm text-zinc-200">Transfer #{id.toString()}</span>
                        <span className="text-xs text-zinc-400">from: {d?.from} → to: {d?.to} | token: {String(d?.tokenId ?? "?")} | amount: {String(d?.amount ?? "?")} | date: {d ? new Date(Number(d.dateCreated) * 1000).toLocaleString() : "?"}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button onClick={() => act(id, "accept")}>{loadingId === id.toString() ? <span className="inline-flex items-center gap-2"><Spinner /> Accept</span> : "Accept"}</Button>
                        <Button onClick={() => act(id, "reject")}>{loadingId === id.toString() ? <span className="inline-flex items-center gap-2"><Spinner /> Reject</span> : "Reject"}</Button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
          <section>
            <h2 className="mb-2 text-lg font-medium text-zinc-100">History</h2>
            <div className="space-y-2">
              {ids.filter((i) => [1,2].includes(details[i.toString()]?.status ?? -1)).length === 0 ? (
                <p className="text-sm text-zinc-400">No completed or rejected transfers.</p>
              ) : (
                ids.filter((i) => [1,2].includes(details[i.toString()]?.status ?? -1)).map((id) => {
                  const d = details[id.toString()];
                  const statusLabel = transferStatusLabel(d?.status ?? -1);
                  return (
                    <div key={id.toString()} className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 shadow">
                      <div className="flex flex-col">
                        <span className="text-sm text-zinc-200">Transfer #{id.toString()}</span>
                        <span className="text-xs text-zinc-400">from: {d?.from} → to: {d?.to} | token: {String(d?.tokenId ?? "?")} | amount: {String(d?.amount ?? "?")} | date: {d ? new Date(Number(d.dateCreated) * 1000).toLocaleString() : "?"}</span>
                        <span className="text-xs text-zinc-300">status: <Badge variant={transferStatusVariant(d?.status ?? -1)}>{statusLabel}</Badge></span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
          {msg && <p className="text-xs text-zinc-400">{msg}</p>}
        </div>
      )}
    </main>
  );
}
