"use client";

import { use } from "react";
import { useState } from "react";
import { useWallet } from "@/src/hooks/useWallet";
import { Web3Service } from "@/src/lib/web3";
import { Button } from "@/src/components/ui/button";

export default function TransferPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const tokenId = Number(id);
  const { isConnected, provider } = useWallet();
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState<number>(0);
  const [msg, setMsg] = useState("");

  const submit = async () => {
    try {
      setMsg("Submitting...");
      const svc = new Web3Service(provider);
      await svc.transfer(to, tokenId, amount);
      setMsg("Transfer requested.");
    } catch (e) {
      const m = e instanceof Error ? e.message : "Failed";
      setMsg(m);
    }
  };

  return (
    <main className="mx-auto max-w-3xl p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Transfer Token #{tokenId}</h1>
      {!isConnected ? (
        <p className="text-sm">Connect your wallet to transfer.</p>
      ) : (
        <div className="rounded-lg border p-4 space-y-3">
          <div className="flex items-center gap-2">
            <label className="w-32 text-sm">To</label>
            <input value={to} onChange={(e) => setTo(e.target.value)} className="flex-1 rounded-md border px-3 py-1.5 text-sm" placeholder="0x..." />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-32 text-sm">Amount</label>
            <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="flex-1 rounded-md border px-3 py-1.5 text-sm" />
          </div>
          <Button onClick={submit}>Send</Button>
          {msg && <p className="text-xs text-gray-600">{msg}</p>}
        </div>
      )}
    </main>
  );
}
