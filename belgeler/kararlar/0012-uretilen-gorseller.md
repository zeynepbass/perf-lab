# 0012: Üretilen görseller ve yazı tipleri

Durum: kabul edildi

## Bağlam

Görsel ve yazı tipi iyileştirmesi ölçülebilmek için gerçekçi ağırlıkta dosyalar gerekir. Telifli ya da ücretli kaynak kullanılmamalı.

## Karar

Ürün fotoğrafları `betikler/urun-cizimi.mjs` içindeki SVG çizimlerinden, üzerine film greni eklenerek 1600x1200 olarak üretilir. Gren, sıkıştırmayı gerçek fotoğrafa yaklaştırır. Yavaş sürüm bu dosyayı tam boy JPEG olarak, hızlı sürüm boyutlandırılmış AVIF ve WebP olarak kullanır.

Geist ve JetBrains Mono, SIL Open Font License ile dağıtılan npm paketlerinden alınır. Hızlı sürüm için `subset-font` ile Türkçe karakter kümesine indirilir.

## Sonuçlar

- Repoda ikili varlık tutulmaz, ekran görüntüleri dışında.
- İlk derleme birkaç saniye uzar; sonuç `.cache/varliklar` altında saklanır.
