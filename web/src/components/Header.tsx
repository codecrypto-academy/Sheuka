"use client";

import Link from "next/link";
import { useWallet } from "@/src/hooks/useWallet";

export default function Header() {
  const { account, isConnected, connect, disconnect } = useWallet();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800 bg-zinc-900/60 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight text-zinc-100">
          Supply Chain Tracker
        </Link>
        <nav className="flex items-center gap-4 text-sm text-zinc-300">
          <Link href="/">Home</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/tokens">Tokens</Link>
          <Link href="/transfers">Transfers</Link>
          <Link href="/admin">Admin</Link>
          <Link href="/profile">Profile</Link>
        </nav>
        <div className="flex items-center gap-2">
          {isConnected ? (
            <button onClick={disconnect} className="rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1 text-sm text-zinc-100">
              {account?.slice(0, 6)}…{account?.slice(-4)}
            </button>
          ) : (
            <button onClick={() => void connect()} className="rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1 text-sm text-zinc-100">
              Connect
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
