# Sorgu önbelleği ve prefetch

## Sorun

Naive sürümde her sayfa, açıldığında veriyi yeniden çeker, yeniden ayrıştırır ve yeniden doğrular. Geri dönmek bile iskelet ekran gösterir.

## Çözüm

- Sunucu verisi TanStack Query ile önbelleğe alınır. Veri kümesi değişmediği için `staleTime` sonsuzdur.
- Menü ve ürün bağlantılarında `pointerenter` ve `focus` olayları hem sayfanın kod parçasını hem de verisini önden ister.
- Filtre değişiminde `placeholderData` ile önceki sonuç ekranda kalır.

## Ödünler

- Hover edilip tıklanmayan bağlantılar gereksiz istek üretebilir. `saveData` açıkken prefetch yapılmaz.
- Önbellek, sayfa kapatılana kadar bellekte kalır.

## Ölçüm

<!-- measurement:start -->

| Metrik               |     Önce |  Sonra | Fark |
| :------------------- | -------: | -----: | ---: |
| Katalog → siparişler | 1.447 ms | 404 ms | −%72 |
| Siparişler → katalog |   234 ms | 156 ms | −%33 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x CPU yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- measurement:end -->
