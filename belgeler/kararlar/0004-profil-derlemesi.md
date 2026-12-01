# 0004: Yayın derlemesinde React profil ölçümü

Durum: kabul edildi

## Bağlam

Çizim sayısı yayın derlemesinde ölçülmeli. React, yayın paketinde `Profiler` geri çağrısını kapatır.

## Karar

İki uygulamada da `react-dom/client`, `react-dom/profiling` olarak çözümlenir. Kart ve satır bileşenlerinin kökünde `CizimSondasi` bulunur.

## Sonuçlar

- Paket boyutu olağan yayın paketinden büyüktür, ancak fark iki uygulamada aynıdır.
- Canlı ölçüm çubuğu gerçek kullanıcıda da çizim sayısını gösterebilir.
- Bu ayar bir ölçüm laboratuvarı içindir, ürün uygulamasına taşınmamalıdır.
