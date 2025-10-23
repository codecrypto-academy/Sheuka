## H1-S1 Instalar Node 18+, Foundry y MetaMask

- Fecha/hora (Europe/Madrid): 23/10/2025, 10:31:01

- Resumen de acciones (Windows 10 PowerShell):
  - Verificado Node.js y npm instalados (Node v22.16.0, npm 10.9.2)
  - Instalado Foundry dentro de WSL (Ubuntu) y verificados forge/anvil
  - MetaMask: verificación manual (pendiente confirmar en navegador)

- Comandos ejecutados:
  - git checkout master && git pull --rebase origin master
  - node --version && npm --version
  - wsl -e bash -lc 'curl -fsSL https://foundry.paradigm.xyz | bash; source ~/.bashrc >/dev/null 2>&1 || true; foundryup; forge --version; anvil --version'

- Resultados de checks:
  - Node/npm: OK → v22.16.0 / 10.9.2
  - Foundry (WSL): OK → foundryup 1.3.0; forge 1.2.3-stable; anvil 1.2.3-stable
  - MetaMask: pendiente (instalación/extensión en navegador)


