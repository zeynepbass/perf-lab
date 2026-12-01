# Arka plan işçisi

## Sorun

Hesaplama ekranı 50.000 siparişi gruplar ve her grup için yeniden örneklemeyle güven aralığı çıkarır. Yavaş sürümde bu iş tıklama olayının içinde, ana iş parçacığında çalışır; sayfa sonuç gelene kadar donar. Sipariş paneli de 9 MB JSON'u ayrıştırıp doğrularken aynı donmayı yaşar.

## Çözüm

- Sipariş verisinin sahibi bir modül arka plan işçisidir. Çekme, ayrıştırma, Zod doğrulaması, filtreleme, özetleme ve yeniden örnekleme işçi içinde yapılır.
- İletişim Comlink ile tipli bir arayüz üzerinden kurulur (`AnalizArayuzu`).
- Tabloya yalnızca görünen aralığın 100'lük sayfaları kopyalanır.
- Hesap sürerken düğme kapanır ve ilerleme göstergesi çizilmeye devam eder.

## Ödünler

- Küçük istekler için mesajlaşma maliyeti eklenir.
- İşçi ilk kullanımda başlatılır; ilk panel açılışında bu maliyet bir kez ödenir.
- İşlemci yavaşlatması işçiyi etkilemediği için işçi süresi tabloya alınmadı; gerekçe [ADR 0005](../kararlar/0005-olcum-yontemi.md) içinde.

## Ölçüm

<!-- olcum:baslangic -->

| Metrik                      |     Önce |    Sonra |  Fark |
| :-------------------------- | -------: | -------: | ----: |
| INP, hesaplama              | 1.232 ms |  < 16 ms |  −%99 |
| Uzun görev, hesaplama       |        1 |        0 | −%100 |
| Engelleme süresi, hesaplama | 1.172 ms |     0 ms | −%100 |
| Katalog → siparişler        | 1.669 ms | 1.544 ms |   −%7 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x işlemci yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- olcum:bitis -->
