# 0002: Hızlı sürüm, yavaş sürümün kopyasından başlar

Durum: kabul edildi

## Bağlam

Her tekniğin kazancını ayrı ayrı göstermek isteniyor. İki uygulama bağımsız yazılırsa hangi farkın hangi teknikten geldiği bilinemez.

## Karar

`uygulamalar/hizli`, `uygulamalar/yavas` uygulamasının birebir kopyası olarak başladı ve `00-baslangic` adıyla ölçüldü. Ardından sekiz teknik ayrı adımlarda uygulandı, her adımın sonunda `olcumler/sonuclar/teknikler` altına yeni bir ölçüm yazıldı.

Testler ve ölçüm hattı bu yüzden tekniklerden önce kuruldu. Ortak uçtan uca ve bütünleşik test paketi iki sürümde de çalışır, böylece hiçbir teknik davranış değiştirerek kazanç elde edemez.

## Sonuçlar

- Tekniklerin sırası sayıları etkiler. Örneğin sanallaştırma, sonraki yeniden çizim adımının görünen kazancını küçültür.
- Tablolar bir önceki adıma göre farkı gösterir, toplam kazanç README tablosundadır.
