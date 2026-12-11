import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.2:4',
  releaseNotes: {
    en_US:
      'Network Connections can connect the hub to Reticulum Network on this server, which shares all of its Reticulum connections with the hub.',
    es_ES:
      'Conexiones de red puede conectar el hub a Red Reticulum en este servidor, que comparte con el hub todas sus conexiones Reticulum.',
    de_DE:
      'Netzwerkverbindungen kann den Hub mit Reticulum Network auf diesem Server verbinden, das alle seine Reticulum-Verbindungen mit dem Hub teilt.',
    pl_PL:
      'Połączenia sieciowe mogą połączyć hub z Reticulum Network na tym serwerze, który udostępnia hubowi wszystkie swoje połączenia Reticulum.',
    fr_FR:
      'Connexions réseau peut relier le hub à Reticulum Network sur ce serveur, qui partage avec le hub toutes ses connexions Reticulum.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
