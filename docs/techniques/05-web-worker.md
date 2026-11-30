# Web Worker

## Sorun

Hesaplama ekranı 50.000 siparişi gruplar ve her grup için bootstrap ile güven aralığı çıkarır. Naive sürümde bu iş tıklama olayının içinde, ana iş parçacığında çalışır; sayfa sonuç gelene kadar donar. Sipariş paneli de 9 MB JSON'u ayrıştırıp doğrularken aynı donmayı yaşar.

## Çözüm

- Sipariş verisinin sahibi bir modül worker'dır. Çekme, ayrıştırma, Zod doğrulaması, filtreleme, özetleme ve bootstrap worker içinde yapılır.
- İletişim Comlink ile tipli bir arayüz üzerinden kurulur (`AnalyticsApi`).
- Tabloya yalnızca görünen aralığın 100'lük sayfaları kopyalanır.
- Hesap sürerken düğme kapanır ve ilerleme göstergesi çizilmeye devam eder.

## Ödünler

- Küçük istekler için mesajlaşma maliyeti eklenir.
- Worker ilk kullanımda başlatılır; ilk panel açılışında bu maliyet bir kez ödenir.
- CPU yavaşlatması worker'ı etkilemediği için worker süresi tabloya alınmadı; gerekçe [ADR 0005](../adr/0005-measurement-method.md) içinde.

## Ölçüm

<!-- measurement:start -->

| Metrik                      |     Önce |    Sonra |  Fark |
| :-------------------------- | -------: | -------: | ----: |
| INP, hesaplama              | 1.232 ms |     0 ms | −%100 |
| Uzun görev, hesaplama       |        1 |        0 | −%100 |
| Engelleme süresi, hesaplama | 1.172 ms |     0 ms | −%100 |
| Katalog → siparişler        | 1.669 ms | 1.544 ms |   −%7 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x CPU yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- measurement:end -->
