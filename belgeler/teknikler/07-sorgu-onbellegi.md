# Sorgu önbelleği ve ön getirme

## Sorun

Yavaş sürümde her sayfa, açıldığında veriyi yeniden çeker, yeniden ayrıştırır ve yeniden doğrular. Geri dönmek bile iskelet ekran gösterir.

## Çözüm

- Sunucu verisi TanStack Query ile önbelleğe alınır. Veri kümesi değişmediği için `staleTime` sonsuzdur.
- Menü ve ürün bağlantılarında `pointerenter` ve `focus` olayları hem sayfanın kod parçasını hem de verisini önden ister.
- Filtre değişiminde `placeholderData` ile önceki sonuç ekranda kalır.

## Ödünler

- Üzerine gelinip tıklanmayan bağlantılar gereksiz istek üretebilir. `saveData` açıkken ön getirme yapılmaz.
- Önbellek, sayfa kapatılana kadar bellekte kalır.

## Ölçüm

<!-- olcum:baslangic -->

| Metrik               |     Önce |  Sonra | Fark |
| :------------------- | -------: | -----: | ---: |
| Katalog → siparişler | 1.447 ms | 404 ms | −%72 |
| Siparişler → katalog |   234 ms | 156 ms | −%33 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x işlemci yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- olcum:bitis -->
