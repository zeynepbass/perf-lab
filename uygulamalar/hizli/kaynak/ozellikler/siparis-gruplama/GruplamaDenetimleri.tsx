import {
  gruplamaBoyutlari,
  orneklemeSayilari,
  type GruplamaBoyutu,
  type OrneklemeSayisi,
} from '@perf-lab/veri';
import { Dugme, Simge, BolumluDenetim } from '@perf-lab/arayuz';

const boyutEtiketleri: Record<GruplamaBoyutu, string> = {
  bolge: 'Bölge',
  kanal: 'Kanal',
  kategori: 'Kategori',
  marka: 'Marka',
};

type GruplamaDenetimleriOzellikleri = {
  boyut: GruplamaBoyutu;
  ornekleme: OrneklemeSayisi;
  calisiyorMu: boolean;
  boyutDegisince: (boyut: GruplamaBoyutu) => void;
  orneklemeDegisince: (ornekleme: OrneklemeSayisi) => void;
  calistirilinca: () => void;
};

export function GruplamaDenetimleri({
  boyut,
  ornekleme,
  calisiyorMu,
  boyutDegisince,
  orneklemeDegisince,
  calistirilinca,
}: GruplamaDenetimleriOzellikleri) {
  return (
    <div className="mb-4 flex flex-wrap items-end gap-4">
      <div className="grid gap-1">
        <span className="altyazi">gruplama</span>
        <BolumluDenetim
          etiket="Gruplama boyutu"
          deger={boyut}
          secenekler={gruplamaBoyutlari.map((deger) => ({ deger, etiket: boyutEtiketleri[deger] }))}
          onValueChange={boyutDegisince}
        />
      </div>
      <div className="grid gap-1">
        <span className="altyazi">yeniden örnekleme</span>
        <BolumluDenetim
          etiket="Yeniden örnekleme sayısı"
          deger={ornekleme}
          secenekler={orneklemeSayilari.map((deger) => ({ deger, etiket: deger }))}
          onValueChange={orneklemeDegisince}
        />
      </div>
      <Dugme niyet="birincil" disabled={calisiyorMu} onClick={calistirilinca}>
        <Simge ad="oynat" className="size-4" />
        {calisiyorMu ? 'Hesaplanıyor' : 'Hesapla'}
      </Dugme>
    </div>
  );
}
