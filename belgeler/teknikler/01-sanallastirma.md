# Liste sanallaştırma

## Sorun

Yavaş katalog, sonsuz kaydırmada her adımda 200 kart ekler ve hiçbirini kaldırmaz. Sipariş tablosu da aynı yolu izler. DOM büyüdükçe stil hesabı, yerleşim ve React uzlaştırması pahalılaşır. Kullanıcı ekranda 20 kart görürken tarayıcı binlercesini taşır.

## Çözüm

- Katalog `useWindowVirtualizer` ile satır bazında sanallaştırıldı. Sütun sayısı `ResizeObserver` ile ölçülen kapsayıcı genişliğinden gelir (`izgaraGeometrisi.ts`).
- Sipariş tablosu kendi kaydırma kabında `useVirtualizer` kullanır.
- Satır yükseklikleri tahminle başlar, `measureElement` ile düzeltilir. Yoğunluk ayarı değişince yeniden ölçülür.
- `role="list"`, `role="table"`, `aria-rowcount` ve `aria-rowindex` korunur; ekran okuyucu toplam satır sayısını görür.

## Ödünler

- Tarayıcının sayfa içi araması yalnızca ekrandaki satırları bulur. Bunun yerine uygulama içi arama kullanılır.
- Hızlı kaydırmada boşluk görünmemesi için `overscan` payı bırakıldı.

## Ölçüm

<!-- olcum:baslangic -->

| Metrik                       |   Önce |  Sonra | Fark |
| :--------------------------- | -----: | -----: | ---: |
| DOM düğümü, ilk ekran        |  2.996 |    480 | −%84 |
| DOM düğümü, kaydırma sonrası | 25.396 |    651 | −%97 |
| INP, arama                   | 200 ms | 128 ms | −%36 |
| INP, favori                  | 104 ms |  72 ms | −%31 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x işlemci yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- olcum:bitis -->
