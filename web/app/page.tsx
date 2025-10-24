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
    <main className="page-shell space-y-12">
      <section className="surface p-8 md:p-12">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
                Plataforma web3
              </span>
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
                Supply Chain Tracker
              </h1>
              <p className="text-base leading-relaxed text-slate-600 md:text-lg">
                Gestiona roles, tokens y transferencias con una experiencia moderna y consistente para todo tu equipo.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {isConnected ? (
                <>
                  <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-100 px-3 py-1 text-sm text-emerald-700">
                    {account}
                  </span>
                  <Button onClick={disconnect} className="bg-slate-900 text-white hover:bg-slate-800">
                    Disconnect
                  </Button>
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
                  className="inline-flex items-center gap-2"
                >
                  <Spinner className="text-indigo-500" /> Connect MetaMask
                </Button>
              )}
            </div>
          </div>
          <div className="surface-muted space-y-4">
            <div>
              <p className="text-sm font-medium text-slate-800">Estado de registro</p>
              <p className="muted">Consulta tu rol y estado actual en el contrato.</p>
            </div>
            {!isConnected ? (
              <p className="text-sm text-slate-500">Conecta tu wallet para solicitar un rol.</p>
            ) : (
              <div className="space-y-3">
                {CONTRACT_CONFIG.address !== "0x0000000000000000000000000000000000000000" && account && <UserStatusInline />}
                {CONTRACT_CONFIG.address === "0x0000000000000000000000000000000000000000" && (
                  <p className="text-xs text-amber-600">Configura la dirección del contrato en src/contracts/config.ts.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
      <section className="surface space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Solicita tu rol</h2>
          <p className="text-sm text-slate-600">Selecciona el rol deseado y envía la solicitud para su aprobación.</p>
        </div>
        {!isConnected ? (
          <p className="text-sm text-slate-500">Conecta tu wallet para realizar solicitudes.</p>
        ) : (
          <div className="space-y-4">
            {CONTRACT_CONFIG.address !== "0x0000000000000000000000000000000000000000" && account && <UserStatusInline />}
            {CONTRACT_CONFIG.address === "0x0000000000000000000000000000000000000000" ? (
              <p className="text-xs text-amber-600">
                Configura la dirección del contrato en src/contracts/config.ts para habilitar las solicitudes de rol.
              </p>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <label htmlFor="role" className="text-sm text-slate-600">
                  Rol
                </label>
                <Select id="role" value={role} onChange={(e) => setRole(e.target.value)} className="w-48">
                  <option>Producer</option>
                  <option>Factory</option>
                  <option>Retailer</option>
                  <option>Consumer</option>
                </Select>
                <Button
                  onClick={async () => {
                    try {
                      setMessage("Enviando solicitud...");
                      const svc = new Web3Service(provider);
                      await svc.requestUserRole(role);
                      setMessage("Solicitud enviada. Espera la aprobación del administrador.");
                      show("Role request sent", "success");
                    } catch (err) {
                      const msg = extractErrorMessage(err);
                      setMessage(msg);
                      show(msg, "error");
                    }
                  }}
                >
                  Solicitar rol
                </Button>
              </div>
            )}
            {message && <p className="text-xs text-slate-500">{message}</p>}
          </div>
        )}
      </section>
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Link
          href="/tokens"
          className="surface flex flex-col gap-2 transition hover:border-indigo-200 hover:bg-indigo-50"
        >
          <h3 className="text-base font-semibold text-slate-900">Tokens</h3>
          <p className="text-sm text-slate-600">Crea y gestiona los activos que representan tu inventario.</p>
        </Link>
        <Link
          href="/transfers"
          className="surface flex flex-col gap-2 transition hover:border-indigo-200 hover:bg-indigo-50"
        >
          <h3 className="text-base font-semibold text-slate-900">Transferencias</h3>
          <p className="text-sm text-slate-600">Acepta, rechaza y sigue el estado de tus transferencias.</p>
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
      {role && <span className="text-xs text-slate-500">({role})</span>}
    </div>
  );
}
