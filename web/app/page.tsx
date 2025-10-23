"use client";

import { useWallet } from "@/src/hooks/useWallet";

export default function Home() {
  const { isConnected, account, connect, disconnect } = useWallet();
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
          <button onClick={() => void connect()} className="mt-2 rounded-md border px-3 py-1 text-sm">Connect MetaMask</button>
        )}
      </div>
      <div className="rounded-lg border p-4">
        <p className="text-sm text-gray-600">Registration status</p>
        <p className="text-sm">Pending UI — will be implemented in H5-S2/S3.</p>
      </div>
    </main>
  );
}
