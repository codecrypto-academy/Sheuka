"use client";

import Link from "next/link";
import { useWallet } from "@/src/hooks/useWallet";

export default function Header() {
  const { account, isConnected, connect, disconnect } = useWallet();

  return (
    <header className="w-full border-b bg-white/50 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight">
          Supply Chain Tracker
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/">Home</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/tokens">Tokens</Link>
          <Link href="/transfers">Transfers</Link>
          <Link href="/admin">Admin</Link>
          <Link href="/profile">Profile</Link>
        </nav>
        <div className="flex items-center gap-2">
          {isConnected ? (
            <button onClick={disconnect} className="rounded-md border px-3 py-1 text-sm">
              {account?.slice(0, 6)}…{account?.slice(-4)}
            </button>
          ) : (
            <button onClick={() => void connect()} className="rounded-md border px-3 py-1 text-sm">
              Connect
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
