# 0001: pnpm çalışma alanıyla tek depo

Durum: kabul edildi

## Bağlam

İki uygulama aynı alan modelini, aynı arayüz bileşenlerini ve aynı veri kümesini kullanmalı. Aksi halde ölçülen fark, iyileştirme yerine içerik farkından gelebilir.

## Karar

pnpm çalışma alanı kullanılır. `paketler/arayuz`, `paketler/veri` ve `paketler/yapilandirma` ortaktır; `uygulamalar/yavas` ve `uygulamalar/hizli` yalnızca performansı etkileyen kararlarda ayrışır. Paketler derlenmeden, TypeScript kaynağı olarak tüketilir; derleme uygulamanın Vite hattında tek seferde yapılır.

## Sonuçlar

- Ortak paketteki bir iyileştirme iki uygulamayı birden etkiler, bu yüzden karşılaştırmayı bozmaz.
- Turborepo gibi bir görev önbelleği eklenmedi. Beş paket için getirisi, kurulum yükünden küçük.
