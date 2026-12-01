# 0009: GitHub Pages üzerinde yönlendirme

Durum: kabul edildi

## Bağlam

GitHub Pages tek sayfa uygulamaları için yeniden yazma kuralı sunmaz.

## Karar

- Bilinen rotalar (`pano`, `hesaplama`, `ayarlar`) için `index.html` kopyası üretilir ve 200 döner.
- Ürün sayfaları gibi dinamik rotalar `404.html` üzerinden `?yonlendir=` parametresiyle uygulamaya taşınır; uygulama açılırken adresi geri yazar.
- `yonlendir` değeri yalnızca uygulama içi yolları kabul eder; `//` ile başlayan değerler yok sayılır.

## Sonuçlar

- Dinamik bağlantılar ilk istekte 404 durum kodu döner. Demo için kabul edilebilir, arama motoru görünürlüğü gereken bir üründe sunucu tarafı yönlendirme gerekir.
