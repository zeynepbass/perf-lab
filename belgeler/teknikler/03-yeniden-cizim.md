# Yeniden çizim iyileştirmesi

## Sorun

Yavaş sürümde tercihler, favoriler ve sayfalama tek bir bağlam içinde durur. Bir karta yıldız vermek, ekrandaki bütün kartları yeniden çizer; satır içi fonksiyonlar ve her çizimde kurulan `Intl` biçimlendiricileri maliyeti büyütür.

## Çözüm

- Favoriler ve tercihler iki ayrı Zustand deposuna taşındı. Kart, `favoriMiSec(kimlik)` seçicisiyle yalnızca kendi bitine abone olur.
- `UrunKarti` ve `SiparisSatiri` `memo` ile sarıldı; aldıkları özellikler referans olarak sabit tutuldu.
- Filtreleme ve sıralama `useMemo` ile yalnızca girdileri değiştiğinde çalışır. Kategori sayıları ayrı bir `useMemo` içinde durur.
- Filtre paneli `memo` ile aramadan ayrıldı; her tuş vuruşunda yeniden çizilmez.
- `Intl` biçimlendiricileri modül düzeyinde bir kez kurulur.

## Nasıl ölçüldü

Her kartın kökünde React `Profiler` bulunur. `onRender` yalnızca kart gerçekten çizildiğinde çağrılır; sayaç `olcumler/sonuclar` altındaki JSON dosyasına yazılır. Yayın derlemesinde Profiler'ın çalışması için iki uygulama da `react-dom/profiling` kullanır.

## Ödünler

- Arama sırasındaki kart çizimi bu adımda azalmaz, biraz artar. Her tuşta farklı ürünler ekrana gelir, bu yüzden `memo` atlayacak kart bulamaz; tuşlar daha hızlı işlendiği için ara sonuçların daha çoğu çizilir. Bu iş bir sonraki adımda ertelenir.
- `memo` her yere konmadı. Yalnızca çok sayıda örneği olan ya da pahalı alt ağaçlara uygulandı.

## Ölçüm

<!-- olcum:baslangic -->

| Metrik                    |   Önce |  Sonra |      Fark |
| :------------------------ | -----: | -----: | --------: |
| Kart çizim sayısı, arama  |    200 |    234 |      +%17 |
| Kart çizim sayısı, favori |     20 |      1 |      −%95 |
| INP, arama                | 136 ms | 136 ms | değişmedi |
| INP, favori               |  64 ms |  64 ms | değişmedi |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x işlemci yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- olcum:bitis -->
