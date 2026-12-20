import { isServer, QueryClient } from '@tanstack/react-query';

const STALE_MS = 30_000;
const GC_MS = 5 * 60_000;

export function makeQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: STALE_MS,
        gcTime: GC_MS,
        refetchOnWindowFocus: false,
        retry: (failures, error) => !(error instanceof SessionExpiredError) && failures < 1,
      },
    },
  });
}

let browserClient: QueryClient | undefined;

/** No servidor, um cliente por requisição; no navegador, um só para a sessão. */
export function getQueryClient(): QueryClient {
  if (isServer) {
    return makeQueryClient();
  }
  browserClient ??= makeQueryClient();
  return browserClient;
}

export class SessionExpiredError extends Error {
  constructor() {
    super('Sessão expirada');
  }
}
