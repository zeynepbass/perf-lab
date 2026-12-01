# 0010: Yorumsuz kod

Durum: kabul edildi

## Karar

Kaynak kodda yorum ve `console` kullanımı yasaktır. Açıklamalar `README.md` ve `belgeler/` altındadır. `betikler/temizlik-taramasi.mjs`, TypeScript tarayıcı API'siyle sözcükler arasındaki boşlukları tarar; metin, şablon ve regex içindeki benzer karakterleri yanlış yakalamaz. CSS, HTML ve YAML dosyaları da kapsanır.

## Sonuçlar

- Niyet isimlendirmeyle anlatılır; gerekçe ADR'ye yazılır.
- `@ts-ignore` benzeri kaçışlar yorum olduğu için kendiliğinden engellenir.
- Kural commit öncesinde ve sürekli bütünleşmede çalışır.
