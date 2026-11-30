import { routes } from '@/shared/config/routes';
import { Button, StateMessage } from '@perf-lab/ui';
import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <StateMessage
      code="404"
      title="Bu adreste ölçülecek bir şey yok"
      description="Bağlantı eskimiş ya da ürün kaldırılmış olabilir."
      action={
        <Button asChild>
          <Link to={routes.catalog}>Kataloğa dön</Link>
        </Button>
      }
    />
  );
}
