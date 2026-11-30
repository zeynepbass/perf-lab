# Route bazlı code splitting

## Sorun

Naive sürüm beş sayfanın tamamını tek dosyada gönderir ve birkaç yardımcı fonksiyon için `lodash` paketinin bütününü taşır. Kataloğa gelen kullanıcı, açmadığı hesaplama ekranının kodunu da indirir ve ayrıştırır.

## Çözüm

- Her sayfa `React.lazy` ile ayrı bir dosyaya bölündü; `Suspense` sınırı uygulama çerçevesinin içinde durur, böylece menü ve ölçüm çubuğu yükleme sırasında ekranda kalır.
- `lodash` kullanımları küçük ve tipli yardımcılarla değiştirildi.
- React ve router ayrı bir `vendor` dosyasına alındı. Uygulama kodu değişse de bu dosya önbellekten gelir.

## Ödünler

- Toplam JS azalmasının kaynağı `lodash`'in çıkarılmasıdır; bölmenin kendisi toplamı küçültmez, ilk yükü küçültür.
- Sayfaya ilk geçişte ek bir istek oluşur. Bu gecikme [sorgu önbelleği ve prefetch](07-query-cache.md) adımında hover ile kapatılır.

## Ölçüm

<!-- measurement:start -->

| Metrik            |     Önce |    Sonra | Fark |
| :---------------- | -------: | -------: | ---: |
| FCP, katalog      |   704 ms |   388 ms | −%45 |
| İlk yük JS (gzip) | 222,3 KB | 190,6 KB | −%14 |
| Toplam JS (gzip)  | 222,1 KB | 202,2 KB |  −%9 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x CPU yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- measurement:end -->
