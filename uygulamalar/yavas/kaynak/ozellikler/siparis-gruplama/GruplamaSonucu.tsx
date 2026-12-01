import { kisaParaBicimle, paraBicimle, tamSayiBicimle, type GruplamaRaporu } from '@perf-lab/veri';
import { CubukListesi, Dagilim, Bolme } from '@perf-lab/arayuz';

const sutunStilleri = 'px-(--hucre-x) py-(--hucre-y) text-right';

export function GruplamaSonucu({ rapor }: { rapor: GruplamaRaporu }) {
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 xl:grid-cols-2">
        <Bolme baslik="Grup toplamları" not={`${tamSayiBicimle(rapor.orneklemBoyutu)} sipariş`}>
          <CubukListesi
            veri={rapor.gruplar.map(({ kimlik, etiket, toplam }) => ({
              kimlik,
              etiket,
              deger: toplam,
            }))}
            degerBicimle={kisaParaBicimle}
            etiket="Grup toplamları"
          />
        </Bolme>
        <Bolme baslik="Sipariş tutarı dağılımı" not="son kutu %5 uç değeri toplar">
          <Dagilim
            dilimler={rapor.dagilim}
            ucBicimle={kisaParaBicimle}
            etiket="Sipariş tutarı dağılımı"
          />
        </Bolme>
      </div>
      <Bolme baslik="İstatistik" not={`%95 güven aralığı, ${rapor.ornekleme} tekrar`} bosalt>
        <div
          role="region"
          aria-label="Grup istatistikleri"
          tabIndex={0}
          className="overflow-x-auto"
        >
          <table className="w-full min-w-[52rem] text-sm">
            <thead className="altyazi border-b border-cizgi bg-yukselti">
              <tr>
                <th scope="col" className="px-(--hucre-x) py-2 text-left font-normal">
                  grup
                </th>
                {['adet', 'ortalama', 'medyan', 'p95', 'sapma', 'güven aralığı'].map(
                  (baslikMetni) => (
                    <th
                      key={baslikMetni}
                      scope="col"
                      className="px-(--hucre-x) py-2 text-right font-normal"
                    >
                      {baslikMetni}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="gosterge">
              {rapor.gruplar.map((grup) => (
                <tr
                  key={grup.kimlik}
                  className="border-b border-cizgi last:border-b-0 hover:bg-yukselti"
                >
                  <th
                    scope="row"
                    className="px-(--hucre-x) py-(--hucre-y) text-left font-sans font-medium"
                  >
                    {grup.etiket}
                  </th>
                  <td className={sutunStilleri}>{tamSayiBicimle(grup.adet)}</td>
                  <td className={sutunStilleri}>{paraBicimle(grup.aritmetikOrtalama)}</td>
                  <td className={sutunStilleri}>{paraBicimle(grup.medyan)}</td>
                  <td className={sutunStilleri}>{paraBicimle(grup.p95)}</td>
                  <td className={sutunStilleri}>{paraBicimle(grup.sapma)}</td>
                  <td className={sutunStilleri}>
                    {paraBicimle(grup.guven[0])} – {paraBicimle(grup.guven[1])}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Bolme>
    </div>
  );
}
