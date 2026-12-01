# 0005: Ölçüm yöntemi

Durum: kabul edildi

## Karar

- Ölçüm, iki uygulamanın yayın derlemesi üzerinde Playwright ile yapılır. Dosyalar GitHub Pages'e benzer başlıklarla (`max-age=600`, gzip) yerel bir sunucudan verilir.
- CDP ile 4x işlemci yavaşlatma ve 10 Mbps / 40 ms ağ uygulanır. Pencere 1440x900'dür.
- Her koşu temiz bir tarayıcı bağlamında başlar. Raporlanan değer koşuların medyanıdır.
- Web yaşamsal değerleri `web-vitals`, uzun görevler `PerformanceObserver`, çizim sayısı React Profiler ile toplanır.

## Sınırlar

- İşlemci yavaşlatması yalnızca ana iş parçacığını etkiler. İşçideki hesaplama süresi yavaşlatılmaz; bu yüzden tabloda işçi süresi yerine INP, uzun görev ve engelleme süresi yer alır.
- Sayılar laboratuvar ölçümüdür. Alan verisi değildir ve makineler arasında değişir.
- Olay süresi ölçümü 16 ms altındaki etkileşimleri raporlamaz. Bu durumda tablo `< 16 ms` gösterir ve fark 16 ms üzerinden, temkinli hesaplanır.
- TTFB yerel sunucu ve ağ öykünmesinden gelir; iki sürümde aynı çıkması beklenir.
