"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useWallet } from "@/src/hooks/useWallet";
import { Web3Service } from "@/src/lib/web3";
import { CONTRACT_CONFIG } from "@/src/contracts/config";
import { Button } from "@/src/components/ui/button";
import { Select } from "@/src/components/ui/select";
import { Badge } from "@/src/components/ui/badge";
import { userStatusLabel, userStatusVariant } from "@/src/lib/status";
import { useToast } from "@/src/components/ui/toast";
import { Spinner } from "@/src/components/ui/spinner";
import { extractErrorMessage } from "@/src/lib/errors";

export default function Home() {
  const { isConnected, account, connect, disconnect, provider } = useWallet();
  const { show } = useToast();
  const [role, setRole] = useState<string>("Producer");
  const [message, setMessage] = useState<string>("");
  return (
    <main className="mx-auto max-w-6xl px-6 py-10 md:py-14 space-y-10">
      <section className="rounded-3xl border border-zinc-800/60 bg-gradient-to-b from-zinc-900/70 to-zinc-900/40 p-8 md:p-12 shadow-lg">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-100">Supply Chain Tracker</h1>
            <p className="mt-4 text-base md:text-lg leading-relaxed text-zinc-400">Gestiona roles, tokens y transferencias con trazabilidad completa.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {isConnected ? (
                <>
                  <span className="rounded-full border border-green-600/40 bg-green-500/15 px-3 py-1 text-sm text-green-300">{account}</span>
                  <Button onClick={disconnect} className="border-zinc-700 bg-zinc-800 text-zinc-100 hover:bg-zinc-700">Disconnect</Button>
                </>
              ) : (
                <Button
                  onClick={async () => {
                    try {
                      await connect();
                      show("Wallet connected", "success");
                    } catch (e) {
                      show(extractErrorMessage(e), "error");
                    }
                  }}
                  className="inline-flex items-center gap-2 border-zinc-700 bg-zinc-800 text-zinc-100 hover:bg-zinc-700"
                >
                  <Spinner /> Connect MetaMask
                </Button>
              )}
            </div>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
            <p className="text-sm text-zinc-400">Registration status</p>
            {!isConnected ? (
              <p className="mt-2 text-sm">Connect your wallet to request a role.</p>
            ) : (
              <div className="mt-3 space-y-3">
                {CONTRACT_CONFIG.address !== "0x0000000000000000000000000000000000000000" && account && (
                  <UserStatusInline />
                )}
                {CONTRACT_CONFIG.address === "0x0000000000000000000000000000000000000000" && (
                  <p className="text-xs text-amber-500">Contract address not configured. Set it in src/contracts/config.ts.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
      <div className="rounded-2xl border border-zinc-700 bg-zinc-800 p-6 shadow-lg backdrop-blur">
        <p className="text-sm text-gray-600">Registration status</p>
        {!isConnected ? (
          <p className="text-sm">Connect your wallet to request a role.</p>
        ) : (
          <div className="mt-2 flex flex-col gap-2">
            {/* Display current status if contract configured */}
            {CONTRACT_CONFIG.address !== "0x0000000000000000000000000000000000000000" && account && (
              <UserStatusInline />
            )}
            {CONTRACT_CONFIG.address === "0x0000000000000000000000000000000000000000" ? (
              <p className="text-xs text-amber-600">Contract address not configured. Set it in src/contracts/config.ts to enable role requests.</p>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <label htmlFor="role" className="text-sm">Role</label>
                  <Select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
                    <option>Producer</option>
                    <option>Factory</option>
                    <option>Retailer</option>
                    <option>Consumer</option>
                  </Select>
                  <Button
                    onClick={async () => {
                      try {
                        setMessage("Sending request...");
                        const svc = new Web3Service(provider);
                        await svc.requestUserRole(role);
                        setMessage("Role request sent. Awaiting admin approval.");
                        show("Role request sent", "success");
                      } catch (err) {
                        const msg = extractErrorMessage(err);
                        setMessage(msg);
                        show(msg, "error");
                      }
                    }}
                  >
                    Request role
                  </Button>
                </div>
                {message && <p className="text-xs text-gray-600">{message}</p>}
              </>
            )}
          </div>
        )}
      </div>
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Link href="/tokens" className="rounded-2xl border border-zinc-700 bg-zinc-800 p-6 shadow hover:border-zinc-600 transition">
          <h3 className="text-zinc-100 font-medium">Tokens</h3>
          <p className="text-sm text-zinc-400">Crea y gestiona tus tokens</p>
        </Link>
        <Link href="/transfers" className="rounded-2xl border border-zinc-700 bg-zinc-800 p-6 shadow hover:border-zinc-600 transition">
          <h3 className="text-zinc-100 font-medium">Transferencias</h3>
          <p className="text-sm text-zinc-400">Acepta o rechaza pendientes</p>
        </Link>
      </section>
    </main>
  );
}

function UserStatusInline() {
  const { account, provider } = useWallet();
  const [status, setStatus] = useState<number | null>(null);
  const [role, setRole] = useState<string>("");

  useEffect(() => {
    const run = async () => {
      if (!account) return;
      try {
        const svc = new Web3Service(provider);
        const info = await svc.getUserInfo(account);
        setStatus(info.status);
        setRole(info.role);
      } catch {
        // ignore
      }
    };
    void run();
  }, [account, provider]);

  if (!account || status === null) return null;
  return (
    <div className="flex items-center gap-2 text-sm">
      <span>Current:</span>
      <Badge variant={userStatusVariant(status)}>{userStatusLabel(status)}</Badge>
      {role && <span className="text-xs text-gray-600">({role})</span>}
    </div>
  );
}
