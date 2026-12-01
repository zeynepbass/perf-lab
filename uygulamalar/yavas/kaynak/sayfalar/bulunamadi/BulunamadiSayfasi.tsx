import { rotalar } from '@/ortak/yapilandirma/rotalar';
import { Dugme, DurumIletisi } from '@perf-lab/arayuz';
import { Link } from 'react-router';

export function BulunamadiSayfasi() {
  return (
    <DurumIletisi
      kod="404"
      baslik="Bu adreste ölçülecek bir şey yok"
      aciklama="Bağlantı eskimiş ya da ürün kaldırılmış olabilir."
      eylem={
        <Dugme asChild>
          <Link to={rotalar.katalog}>Kataloğa dön</Link>
        </Dugme>
      }
    />
  );
}
