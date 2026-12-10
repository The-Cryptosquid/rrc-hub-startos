import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.2:2',
  releaseNotes: {
    en_US: `Packaging update; rrcd itself stays at 0.3.2.

- Requires StartOS 0.4.3 or later
- Fixes package commands that could hang until they timed out`,
    es_ES: `Actualización del paquete; rrcd sigue en la versión 0.3.2.

- Requiere StartOS 0.4.3 o posterior
- Corrige comandos del paquete que podían quedarse colgados hasta agotar su tiempo de espera`,
    de_DE: `Paketaktualisierung; rrcd selbst bleibt bei 0.3.2.

- Erfordert StartOS 0.4.3 oder neuer
- Behebt Paketbefehle, die bis zu ihrem Zeitlimit hängen bleiben konnten`,
    pl_PL: `Aktualizacja pakietu; sam rrcd pozostaje w wersji 0.3.2.

- Wymaga StartOS 0.4.3 lub nowszego
- Naprawia polecenia pakietu, które mogły zawiesić się aż do upływu limitu czasu`,
    fr_FR: `Mise à jour du paquet ; rrcd reste en version 0.3.2.

- Nécessite StartOS 0.4.3 ou version ultérieure
- Corrige des commandes du paquet qui pouvaient rester bloquées jusqu'à leur délai d'expiration`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
