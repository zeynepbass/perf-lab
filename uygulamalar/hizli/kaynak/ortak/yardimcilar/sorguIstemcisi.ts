import { QueryClient } from '@tanstack/react-query';

const YENIDEN_DENEME_GECIKMESI = 300;

export function sorguIstemcisiOlustur() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: Infinity,
        gcTime: Infinity,
        retry: 1,
        retryDelay: YENIDEN_DENEME_GECIKMESI,
        refetchOnWindowFocus: false,
      },
    },
  });
}
