# 0006: Durum yerleşimi

Durum: kabul edildi

## Karar

Hızlı sürümde durum, onu okuyan en yakın yerde durur:

| Durum            | Yer                                    |
| :--------------- | :------------------------------------- |
| Filtreler        | Sayfa durumu, adrese gecikmeyle yansır |
| Favoriler        | Zustand, kimlik bazlı seçici           |
| Tema ve yoğunluk | Zustand, `localStorage`                |
| Sunucu verisi    | TanStack Query                         |
| Hesaplama sonucu | Sayfa                                  |

Filtrelerin adreste durması, sürümler arası geçişte aynı görünümün açılmasını sağlar.

## Sonuçlar

- Genel bağlam yoktur. Favori değişimi yalnızca ilgili düğmeyi çizer.
- Adres biçimi `paketler/veri` içindeki Zod kodlayıcılarıyla doğrulanır; bozuk parametreler varsayılana düşer.
