# 0008: Araç sürümleri

Durum: kabul edildi

## Karar

- Vite 7 kullanılır. Vite 8 küçültme işini Oxc'a taşıdı; proje `esbuild.drop` ile `console` ve `debugger` ifadelerini düşürmeyi şart koşuyor ve bu ayar Vite 7'de birinci sınıf destekleniyor.
- TypeScript 5.9 kullanılır. Yerel derleyiciye dayanan 7.x sürümü, temizlik taraması betiğinin kullandığı tarayıcı API'sini ve `typescript-eslint`'in beklediği arayüzü sunmuyor.
- React Router 7, jsdom 26 ve size-limit 11 kullanılır; daha yeni ana sürümler Node 22.12'den yüksek bir alt sınır istiyor.
- Tüm bağımlılıklar ücretsiz ve açık kaynaklıdır; hiçbir servis hesabı ya da gizli anahtar gerekmez.
