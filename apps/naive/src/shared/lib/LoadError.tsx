import { Button, StateMessage } from '@perf-lab/ui';

export function LoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <StateMessage
      tone="error"
      title="Veri yüklenemedi"
      description="Bağlantını kontrol edip yeniden dene."
      action={<Button onClick={onRetry}>Yeniden dene</Button>}
    />
  );
}
