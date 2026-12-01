# 0007: Siparişler arka plan işçisinde yaşar

Durum: kabul edildi

## Bağlam

50.000 siparişi ana iş parçacığında ayrıştırmak, doğrulamak ve gruplamak uzun görev üretir. Yalnızca hesabı işçiye taşıyıp veriyi ana iş parçacığında tutmak, her çağrıda 50.000 nesnenin kopyalanmasına yol açar.

## Karar

Sipariş verisinin sahibi arka plan işçisidir. İşçi veriyi kendisi çeker, doğrular ve bellekte tutar. Ana iş parçacığı Comlink üzerinden özet ve görünen satırları ister; tablo satırları 100'lük sayfalarla gelir.

## Sonuçlar

- Ana iş parçacığına yalnızca ekranda gereken veri kopyalanır.
- İşçi ile iletişim `analizIstemcisi` modülünün arkasındadır; testler aynı arayüzü işçi olmadan çalıştırır.
