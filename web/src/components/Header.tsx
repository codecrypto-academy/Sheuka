"use client";

import Link from "next/link";
import { useWallet } from "@/src/hooks/useWallet";
import { Button } from "@/src/components/ui/button";

export default function Header() {
  const { account, isConnected, connect, disconnect } = useWallet();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/70 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-semibold tracking-tight text-slate-900">
          Supply Chain Tracker
        </Link>
        <nav className="hidden items-center gap-4 text-sm text-slate-600 sm:flex">
          <Link className="transition-colors hover:text-slate-900" href="/">
            Home
          </Link>
          <Link className="transition-colors hover:text-slate-900" href="/dashboard">
            Dashboard
          </Link>
          <Link className="transition-colors hover:text-slate-900" href="/tokens">
            Tokens
          </Link>
          <Link className="transition-colors hover:text-slate-900" href="/transfers">
            Transfers
          </Link>
          <Link className="transition-colors hover:text-slate-900" href="/admin">
            Admin
          </Link>
          <Link className="transition-colors hover:text-slate-900" href="/profile">
            Profile
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          {isConnected ? (
            <Button
              className="border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200"
              onClick={disconnect}
            >
              {account?.slice(0, 6)}…{account?.slice(-4)}
            </Button>
          ) : (
            <Button onClick={() => void connect()} className="px-3 py-1 text-xs font-medium">
              Connect
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
