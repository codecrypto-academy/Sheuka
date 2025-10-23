"use client";

import { useEffect, useState } from "react";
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
    <main className="mx-auto max-w-6xl p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Welcome to Supply Chain Tracker</h1>
      <div className="rounded-lg border p-4">
        <p className="text-sm text-gray-600">Connection</p>
        {isConnected ? (
          <div className="mt-2 flex items-center gap-3">
            <span className="rounded-md bg-green-100 px-2 py-1 text-xs text-green-800">Connected</span>
            <span className="text-sm">{account}</span>
            <button onClick={disconnect} className="rounded-md border px-3 py-1 text-sm">Disconnect</button>
          </div>
        ) : (
            <button
              onClick={async () => {
                try {
                  await connect();
                  show("Wallet connected", "success");
                } catch (e) {
                  show(extractErrorMessage(e), "error");
                }
              }}
              className="mt-2 inline-flex items-center gap-2 rounded-md border px-3 py-1 text-sm"
            >
              <Spinner /> Connect MetaMask
            </button>
        )}
      </div>
      <div className="rounded-lg border p-4">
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
