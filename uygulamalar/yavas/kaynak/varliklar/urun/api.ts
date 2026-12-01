import { jsonGetir } from '@/ortak/yardimcilar/jsonGetir';
import { urunListesiSemasi } from '@perf-lab/veri';

export const urunleriYukle = () => jsonGetir('veri/urunler.json', urunListesiSemasi);
