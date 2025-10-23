"use client";

import { useEffect, useState } from "react";
import { useWallet } from "@/src/hooks/useWallet";
import { Web3Service } from "@/src/lib/web3";
import { Button } from "@/src/components/ui/button";

export default function Page() {
  const { isConnected, account, provider } = useWallet();
  const [ids, setIds] = useState<bigint[]>([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const run = async () => {
      if (!isConnected || !account) return;
      try {
        const svc = new Web3Service(provider);
        const res = await svc.getUserTransfers(account);
        setIds(res);
      } catch {
        // ignore fetch errors
      }
    };
    void run();
  }, [isConnected, account, provider]);

  const act = async (id: bigint, type: "accept" | "reject") => {
    try {
      setMsg("Submitting...");
      const svc = new Web3Service(provider);
      if (type === "accept") await svc.acceptTransfer(Number(id));
      else await svc.rejectTransfer(Number(id));
      setMsg("Done.");
    } catch (e) {
      const m = e instanceof Error ? e.message : "Failed";
      setMsg(m);
    }
  };

  return (
    <main className="mx-auto max-w-6xl p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Transfers</h1>
      {!isConnected ? (
        <p className="text-sm">Connect your wallet to view transfers.</p>
      ) : (
        <div className="space-y-2">
          {ids.length === 0 ? (
            <p className="text-sm text-gray-500">No transfers found.</p>
          ) : (
            ids.map((id) => (
              <div key={id.toString()} className="flex items-center justify-between rounded-md border p-3">
                <span className="text-sm">Transfer #{id.toString()}</span>
                <div className="flex items-center gap-2">
                  <Button onClick={() => act(id, "accept")}>Accept</Button>
                  <Button onClick={() => act(id, "reject")}>Reject</Button>
                </div>
              </div>
            ))
          )}
          {msg && <p className="text-xs text-gray-600">{msg}</p>}
        </div>
      )}
    </main>
  );
}
