"use client";

import { useState } from "react";
import { useWallet } from "@/src/hooks/useWallet";
import { Web3Service } from "@/src/lib/web3";
import { Button } from "@/src/components/ui/button";

export default function AdminUsersPage() {
  const { isConnected, provider } = useWallet();
  const [addr, setAddr] = useState("");
  const [msg, setMsg] = useState("");

  const act = async (status: number) => {
    try {
      setMsg("Sending...");
      const svc = new Web3Service(provider);
      await svc.changeStatusUser(addr, status);
      setMsg("Updated user status.");
    } catch (e) {
      const m = e instanceof Error ? e.message : "Failed";
      setMsg(m);
    }
  };

  return (
    <main className="mx-auto max-w-6xl p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Admin / Users</h1>
      {!isConnected ? (
        <p className="text-sm">Connect your wallet as admin.</p>
      ) : (
        <div className="rounded-lg border p-4 space-y-3">
          <div className="flex items-center gap-2">
            <label htmlFor="addr" className="text-sm">User address</label>
            <input id="addr" value={addr} onChange={(e) => setAddr(e.target.value)} className="w-[420px] rounded-md border px-3 py-1.5 text-sm" placeholder="0x..." />
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={() => act(1)}>Approve</Button>
            <Button onClick={() => act(2)}>Reject</Button>
            <Button onClick={() => act(3)}>Cancel</Button>
          </div>
          {msg && <p className="text-xs text-gray-600">{msg}</p>}
        </div>
      )}
    </main>
  );
}
