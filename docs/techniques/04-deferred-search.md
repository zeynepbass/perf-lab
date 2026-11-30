# Ertelenmiş arama

## Sorun

Arama kutusuna basılan her tuş, 10.000 ürünü filtreleyip sıralayan ve ızgarayı çizen işi aynı görevde çalıştırır. Harfin ekranda görünmesi bu işin bitmesini bekler.

## Çözüm

- Arama metni giriş alanının yanında yerel state olarak durur; alan anında güncellenir.
- Filtrelenen liste `useDeferredValue` ile düşük öncelikte hesaplanır. Yeni tuş gelirse React yarım kalan işi bırakır.
- URL güncellemesi 250 ms debounce edilir; böylece router her harfte çalışmaz.
- Ürün adları bir kez normalize edilip indekslenir (`createProductIndex`), her tuşta 10.000 ad yeniden işlenmez.
- Aynı yol tıklamalı filtreler ve sipariş paneli için de geçerlidir: kontrol hemen tepki verir, liste arkadan gelir.

## Ödünler

- Liste, giriş alanını kısa bir süre geriden takip eder. Bu sırada `aria-busy` verilir.
- Indeks, ürün başına kısa bir metin kadar bellek kullanır.

## Ölçüm

<!-- measurement:start -->

| Metrik                    |   Önce | Sonra |  Fark |
| :------------------------ | -----: | ----: | ----: |
| Kart render sayısı, arama |    234 |    74 |  −%68 |
| INP, arama                | 136 ms | 24 ms |  −%82 |
| Uzun görev, arama         |      9 |     0 | −%100 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x CPU yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- measurement:end -->
