# Görsel optimizasyonu

## Sorun

Naive sürüm 210 piksellik kart için 1600x1200 JPEG indirir. `width` ve `height` olmadığı için kartlar görsel gelince uzar, içerik kayar. Ekran dışındaki görseller de hemen indirilir.

## Çözüm

- Görseller 320, 640, 960 ve 1280 piksel genişlikte AVIF ve WebP olarak üretilir; `srcset` ve `sizes` ile tarayıcı doğru dosyayı seçer.
- Her görselde `width`, `height` ve `aspect-ratio` vardır; yer baştan ayrılır.
- İlk satırdaki kartlar ve ürün detayındaki ana görsel `fetchpriority="high"` ile, diğerleri `loading="lazy"` ve `decoding="async"` ile yüklenir.
- Sanallaştırılmış ızgaranın satır yüksekliği görsel beklemeden bilinir.

## Ödünler

- Her görsel için sekiz dosya üretilir, derleme çıktısı büyür.
- AVIF kodlaması yavaştır; sonuç önbellekte saklanır.

- Ürün görselleri çizimden üretildiği için gerçek fotoğraftan daha iyi sıkışır. Görsel aktarımındaki oran gerçek bir katalogda daha düşük olur; yer ayırma ve doğru boyut seçiminin etkisi değişmez.

## Ölçüm

<!-- measurement:start -->

| Metrik                       |       Önce |    Sonra |  Fark |
| :--------------------------- | ---------: | -------: | ----: |
| LCP, katalog                 |   3.096 ms | 1.292 ms |  −%58 |
| CLS, katalog                 |      0,175 |    0,000 | −%100 |
| Aktarılan veri, katalog      | 4.770,5 KB | 824,7 KB |  −%83 |
| LCP, ürün detayı             |   1.456 ms | 1.096 ms |  −%25 |
| CLS, ürün detayı             |      0,070 |    0,000 | −%100 |
| Görsel aktarımı, ürün detayı |   399,1 KB |   5,9 KB |  −%99 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x CPU yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- measurement:end -->
