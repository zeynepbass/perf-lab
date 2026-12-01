# 0003: Derleme zamanında üretilen sabit veri

Durum: kabul edildi

## Bağlam

Demo, sunucu ve gizli anahtar gerektirmeden GitHub Pages üzerinde çalışmalı. Veri her ölçümde aynı olmalı.

## Karar

10.000 ürün ve 50.000 sipariş `mulberry32` tabanlı, tohumlu bir üreticiyle derleme sırasında JSON dosyalarına yazılır. Uygulamalar bu dosyaları gerçek ağ isteğiyle çeker ve Zod ile doğrular.

Üretilen veri, görsel ve yazı tipleri depoya eklenmez; `pnpm varliklar` bunları `.cache/varliklar` altında üretir ve uygulamaların `sabit` klasörlerine kopyalar.

## Sonuçlar

- Üretici kodu tarayıcıya gitmez, ağ ve ayrıştırma maliyeti gerçekçi kalır.
- Veri tarihleri sabit bir referans gününe (`BASVURU_TARIHI`) göre hesaplanır, ölçümler güne göre değişmez.
