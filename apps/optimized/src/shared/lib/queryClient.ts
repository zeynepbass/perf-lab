import { QueryClient } from '@tanstack/react-query';

const RETRY_DELAY = 300;

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: Infinity,
        gcTime: Infinity,
        retry: 1,
        retryDelay: RETRY_DELAY,
        refetchOnWindowFocus: false,
      },
    },
  });
}
