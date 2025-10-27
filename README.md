# PFM Traza 2025 — Supply Chain DApp

Monorepo con contratos inteligentes (Foundry) y frontend (Next.js) para trazabilidad y tokenización en la cadena de suministro.

## Documentación

- Guía de despliegue y ejecución: [doc/DEPLOY.md](doc/DEPLOY.md)
- Estrategia de pruebas E2E: [doc/E2E_TEST_STRATEGY.md](doc/E2E_TEST_STRATEGY.md)
- Estrategia de pruebas de integración: [doc/INTEGRATION_TEST_STRATEGY.md](doc/INTEGRATION_TEST_STRATEGY.md)

## Demo en video

- Presentación y demo: [media/Presentacion.mp4](media/Presentacion.mp4)

## Estructura del proyecto

- Contratos (Foundry): `sc/`
- Web app (Next.js): `web/`
- Documentación: `doc/`
- Media: `media/`

## CI

- GitHub Actions ejecuta format/build/tests de Foundry en `sc/` para pushes y PRs: `.github/workflows/ci-foundry.yml`.
