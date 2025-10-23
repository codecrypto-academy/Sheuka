"use client";

import { use } from "react";
import { useEffect, useMemo, useState } from "react";
import { useWallet } from "@/src/hooks/useWallet";
import { Web3Service } from "@/src/lib/web3";

export default function TokenDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const tokenId = Number(id);
  const { isConnected, account, provider } = useWallet();
  const [meta, setMeta] = useState<{
    id: bigint;
    creator: string;
    name: string;
    totalSupply: bigint;
    features: string;
    parentId: bigint;
    dateCreated: bigint;
  } | null>(null);
  const [balance, setBalance] = useState<bigint | null>(null);
  const [tree, setTree] = useState<Array<{ id: bigint; name: string }>>([]);
  const svc = useMemo(() => new Web3Service(provider), [provider]);

  useEffect(() => {
    const run = async () => {
      try {
        const raw = await svc.getToken(tokenId);
        const m = {
          id: raw.id as bigint,
          creator: raw.creator as string,
          name: raw.name as string,
          totalSupply: raw.totalSupply as bigint,
          features: raw.features as string,
          parentId: raw.parentId as bigint,
          dateCreated: raw.dateCreated as bigint,
        };
        setMeta(m);
        if (account) {
          const b = await svc.getTokenBalance(tokenId, account);
          setBalance(b);
        }
        // Build parent tree
        const nodes: Array<{ id: bigint; name: string }> = [];
        let currentParent = m.parentId;
        while (currentParent !== BigInt(0)) {
          const pRaw = await svc.getToken(Number(currentParent));
          nodes.push({ id: pRaw.id as bigint, name: pRaw.name as string });
          currentParent = pRaw.parentId as bigint;
        }
        setTree(nodes);
      } catch {
        // ignore load errors
      }
    };
    if (isConnected) void run();
  }, [isConnected, account, svc, tokenId]);

  return (
    <main className="mx-auto max-w-3xl p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Token #{id}</h1>
      {!isConnected ? (
        <p className="text-sm">Connect your wallet to view details.</p>
      ) : !meta ? (
        <p className="text-sm text-gray-500">Loading...</p>
      ) : (
        <div className="space-y-4">
          <section className="rounded-lg border p-4">
            <h2 className="text-lg font-medium">Metadata</h2>
            <div className="mt-2 text-sm">
              <div><span className="font-medium">Name:</span> {meta.name}</div>
              <div><span className="font-medium">Creator:</span> {meta.creator}</div>
              <div><span className="font-medium">Total Supply:</span> {String(meta.totalSupply)}</div>
              <div><span className="font-medium">Features:</span> <code className="text-xs">{meta.features}</code></div>
              <div><span className="font-medium">Date:</span> {String(meta.dateCreated)}</div>
            </div>
          </section>
          <section className="rounded-lg border p-4">
            <h2 className="text-lg font-medium">Your Balance</h2>
            <div className="mt-2 text-sm">{balance !== null ? String(balance) : "-"}</div>
          </section>
          <section className="rounded-lg border p-4">
            <h2 className="text-lg font-medium">Parent Tree</h2>
            {tree.length === 0 ? (
              <p className="mt-2 text-sm text-gray-500">No parent lineage.</p>
            ) : (
              <ul className="mt-2 list-disc pl-5 text-sm">
                {tree.map((n) => (
                  <li key={n.id.toString()}>
                    <span className="font-medium">#{n.id.toString()}</span> {n.name}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
