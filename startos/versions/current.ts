import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.6.1:0',
  releaseNotes: {
    en_US:
      'Updated Stirling PDF to 3.6.1. Fixes OAuth/OIDC sign-ins failing with "no token received" and logs more detail when a sign-in fails. Full notes: https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.1',
    es_ES:
      'Stirling PDF actualizado a 3.6.1. Corrige los inicios de sesión OAuth/OIDC que fallaban con "no token received" y registra más detalles cuando un inicio de sesión falla. Notas completas: https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.1',
    de_DE:
      'Stirling PDF auf 3.6.1 aktualisiert. Behebt OAuth/OIDC-Anmeldungen, die mit „no token received“ fehlschlugen, und protokolliert mehr Details, wenn eine Anmeldung fehlschlägt. Vollständige Hinweise: https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.1',
    pl_PL:
      'Zaktualizowano Stirling PDF do wersji 3.6.1. Naprawia logowanie OAuth/OIDC kończące się błędem „no token received” i zapisuje więcej szczegółów w logach, gdy logowanie się nie powiedzie. Pełne informacje: https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.1',
    fr_FR:
      'Mise à jour de Stirling PDF vers la version 3.6.1. Corrige les connexions OAuth/OIDC qui échouaient avec « no token received » et journalise davantage de détails en cas d’échec de connexion. Notes complètes : https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.1',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
