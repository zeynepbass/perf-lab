# 0011: Tasarım değişkenleri

Durum: kabul edildi

## Karar

Değişkenler `paketler/arayuz/kaynak/stiller/degiskenler.css` içinde CSS değişkeni olarak tanımlanır ve Tailwind v4 `@theme inline` ile yardımcı sınıflara bağlanır. Tema, sürüm ve yoğunluk kök öğedeki `data-*` nitelikleriyle seçilir; değişim yeniden çizim gerektirmez.

Vurgu renginin üç rolü vardır: dolgu (`sinyal`), metin (`sinyal-metin`) ve grafik işareti (`sinyal-isaret`). Limon, açık zeminde metin olarak okunmadığı için bu ayrım zorunludur.

## Sonuçlar

- İki temanın AA kontrastı `karsitlik.test.ts` ile doğrulanır.
- Sürüm rengi `data-surum` ile gelir; bileşenler hangi uygulamada olduklarını bilmez.
