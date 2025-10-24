export default function Page() {
  return (
    <main className="page-shell space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">Panel de administración</h1>
        <p className="text-sm text-slate-600">
          Herramientas para gestionar usuarios, roles y configuraciones del sistema.
        </p>
      </div>
      <section className="surface space-y-3">
        <h2 className="text-lg font-semibold text-slate-900">Próximamente</h2>
        <p className="text-sm text-slate-600">
          Estamos preparando las vistas de administración. Mientras tanto, utiliza las secciones disponibles para gestionar
          tokens y transferencias.
        </p>
      </section>
    </main>
  );
}
