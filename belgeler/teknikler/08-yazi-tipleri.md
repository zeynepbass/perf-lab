# Yazı tipi iyileştirmesi

## Sorun

Yavaş sürüm yedi sabit yazı tipi dosyası indirir. Dosyalar yüzlerce dilin karakterini taşır, CSS ayrıştırılmadan keşfedilmez ve `font-display: block` yüzünden metin yazı tipi gelene kadar görünmez.

## Çözüm

- Geist ve JetBrains Mono, arayüzde kullanılan Latin ve Türkçe karakterlere indirildi (`subset-font`).
- Yedi sabit dosya yerine Geist için tek değişken yazı tipi kullanılır.
- Geist dosyası `rel="preload"` ile HTML'den keşfedilir.
- `font-display: swap` ve ölçüleri eşitlenmiş yedek yazı tipleri (`size-adjust`, `ascent-override`) ile metin hemen görünür, geçişte kayma olmaz.

## Ödünler

- Alt küme dışındaki karakterler yedek yazı tipine düşer.
- `swap`, yavaş ağda kısa bir yazı tipi değişimi gösterir.

## Ölçüm

<!-- olcum:baslangic -->

| Metrik                  |     Önce |    Sonra | Fark |
| :---------------------- | -------: | -------: | ---: |
| LCP, katalog            | 1.228 ms | 1.112 ms |  −%9 |
| FCP, katalog            |   448 ms |   444 ms |  −%1 |
| Aktarılan veri, katalog | 836,5 KB | 602,9 KB | −%28 |
| Yazı tipi aktarımı      | 316,1 KB |  82,5 KB | −%74 |
| LCP, ürün detayı        | 1.028 ms |   896 ms | −%13 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x işlemci yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- olcum:bitis -->
