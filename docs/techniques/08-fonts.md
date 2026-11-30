# Font optimizasyonu

## Sorun

Naive sürüm yedi statik font dosyası indirir. Dosyalar yüzlerce dilin karakterini taşır, CSS ayrıştırılmadan keşfedilmez ve `font-display: block` yüzünden metin font gelene kadar görünmez.

## Çözüm

- Geist ve JetBrains Mono, arayüzde kullanılan Latin ve Türkçe karakterlere indirildi (`subset-font`).
- Yedi statik dosya yerine Geist için tek değişken font kullanılır.
- Geist dosyası `rel="preload"` ile HTML'den keşfedilir.
- `font-display: swap` ve ölçüleri eşitlenmiş yedek fontlar (`size-adjust`, `ascent-override`) ile metin hemen görünür, geçişte kayma olmaz.

## Ödünler

- Alt küme dışındaki karakterler yedek fonta düşer.
- `swap`, yavaş ağda kısa bir yazı tipi değişimi gösterir.

## Ölçüm

<!-- measurement:start -->

| Metrik                  |     Önce |    Sonra | Fark |
| :---------------------- | -------: | -------: | ---: |
| LCP, katalog            | 1.228 ms | 1.112 ms |  −%9 |
| FCP, katalog            |   448 ms |   444 ms |  −%1 |
| Aktarılan veri, katalog | 836,5 KB | 602,9 KB | −%28 |
| Font aktarımı           | 316,1 KB |  82,5 KB | −%74 |
| LCP, ürün detayı        | 1.028 ms |   896 ms | −%13 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x CPU yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- measurement:end -->
