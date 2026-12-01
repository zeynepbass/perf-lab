import { jsonGetir } from '@/ortak/yardimcilar/jsonGetir';
import { siparisListesiSemasi } from '@perf-lab/veri';

export const siparisleriYukle = () => jsonGetir('veri/siparisler.json', siparisListesiSemasi);
