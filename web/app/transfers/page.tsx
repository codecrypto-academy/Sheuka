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
    <main className="page-shell space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">Transferencias</h1>
        <p className="text-sm text-slate-600">Gestiona solicitudes pendientes y revisa tu historial reciente.</p>
      </div>
      {!isConnected ? (
        <p className="text-sm text-slate-500">Conecta tu wallet para ver transferencias.</p>
      ) : (
        <div className="space-y-6">
          <section className="surface space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Pendientes</h2>
              <Badge variant="yellow">{ids.filter((i) => details[i.toString()]?.status === 0).length} abiertas</Badge>
            </div>
            <div className="space-y-3">
              {ids.filter((i) => details[i.toString()]?.status === 0).length === 0 ? (
                <p className="text-sm text-slate-500">No tienes transferencias pendientes.</p>
              ) : (
                ids
                  .filter((i) => details[i.toString()]?.status === 0)
                  .map((id) => {
                    const d = details[id.toString()];
                    return (
                      <div
                        key={id.toString()}
                        className="surface-muted flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
                      >
                        <div className="space-y-1 text-sm text-slate-600">
                          <span className="font-medium text-slate-900">Transfer #{id.toString()}</span>
                          <span className="block text-xs text-slate-500">
                            de: {d?.from} → para: {d?.to} | token: {String(d?.tokenId ?? "?")} | cantidad: {String(d?.amount ?? "?")} |
                            fecha: {d ? new Date(Number(d.dateCreated) * 1000).toLocaleString() : "?"}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Button
                            onClick={() => act(id, "accept")}
                            className="bg-emerald-600 hover:bg-emerald-500"
                          >
                            {loadingId === id.toString() ? (
                              <span className="inline-flex items-center gap-2">
                                <Spinner className="text-white" /> Aceptar
                              </span>
                            ) : (
                              "Aceptar"
                            )}
                          </Button>
                          <Button
                            onClick={() => act(id, "reject")}
                            className="bg-rose-500 hover:bg-rose-400"
                          >
                            {loadingId === id.toString() ? (
                              <span className="inline-flex items-center gap-2">
                                <Spinner className="text-white" /> Rechazar
                              </span>
                            ) : (
                              "Rechazar"
                            )}
                          </Button>
                        </div>
                      </div>
                    );
                  })
              )}
            </div>
          </section>
          <section className="surface space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Historial</h2>
              <Badge variant="gray">Actividad</Badge>
            </div>
            <div className="space-y-3">
              {ids.filter((i) => [1, 2].includes(details[i.toString()]?.status ?? -1)).length === 0 ? (
                <p className="text-sm text-slate-500">No hay transferencias completadas o rechazadas.</p>
              ) : (
                ids
                  .filter((i) => [1, 2].includes(details[i.toString()]?.status ?? -1))
                  .map((id) => {
                    const d = details[id.toString()];
                    const statusLabel = transferStatusLabel(d?.status ?? -1);
                    return (
                      <div key={id.toString()} className="surface-muted space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-medium text-slate-900">Transfer #{id.toString()}</span>
                          <Badge variant={transferStatusVariant(d?.status ?? -1)}>{statusLabel}</Badge>
                        </div>
                        <p className="text-xs text-slate-500">
                          de: {d?.from} → para: {d?.to} | token: {String(d?.tokenId ?? "?")} | cantidad: {String(d?.amount ?? "?")} |
                          fecha: {d ? new Date(Number(d.dateCreated) * 1000).toLocaleString() : "?"}
                        </p>
                      </div>
                    );
                  })
              )}
            </div>
          </section>
          {msg && <p className="text-xs text-slate-500">{msg}</p>}
        </div>
      )}
    </main>
  );
}
