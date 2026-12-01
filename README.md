# perf-lab

Aynı React uygulamasının bilerek yavaş yazılmış ve sekiz teknikle iyileştirilmiş iki sürümü; her iyileştirme ölçülmüş sayılarla belgeli.

[![Kalite](https://github.com/zeynepbass/perf-lab/actions/workflows/kalite.yml/badge.svg)](https://github.com/zeynepbass/perf-lab/actions/workflows/kalite.yml)
[![Yayın](https://github.com/zeynepbass/perf-lab/actions/workflows/yayin.yml/badge.svg)](https://github.com/zeynepbass/perf-lab/actions/workflows/yayin.yml)
[![Kapsam](https://img.shields.io/endpoint?url=https://zeynepbass.github.io/perf-lab/rozetler/kapsam.json)](https://zeynepbass.github.io/perf-lab/rozetler/kapsam.json)
[![Lisans: Tescilli](https://img.shields.io/badge/lisans-tescilli-C6F432)](LICENSE)

![Hızlı sürümün sipariş paneli, koyu tema](belgeler/ekran-goruntuleri/pano-koyu.png)

## Canlı demo

| Sürüm | Adres |
| :-- | :-- |
| Yavaş | https://zeynepbass.github.io/perf-lab/yavas/ |
| Hızlı | https://zeynepbass.github.io/perf-lab/hizli/ |
| Storybook | https://zeynepbass.github.io/perf-lab/storybook/ |

Sağ üstteki anahtar, açık olan sayfanın diğer sürümüne geçer. En üstteki ölçüm çubuğu çizim sayısını, DOM düğüm sayısını ve son etkileşim süresini canlı gösterir.

## Sonuçlar

<!-- sonuclar:baslangic -->

| Metrik | Yavaş | Hızlı | İyileşme |
| :-- | --: | --: | --: |
| LCP, katalog | 2.896 ms | 1.076 ms | −%63 |
| FCP, katalog | 604 ms | 436 ms | −%28 |
| CLS, katalog | 0,276 | 0,000 | −%100 |
| TTFB | 41 ms | 41 ms | değişmedi |
| Toplam engelleme süresi, katalog | 227 ms | 206 ms | −%9 |
| Uzun görev, katalog | 3 | 3 | değişmedi |
| Aktarılan veri, katalog | 5.573,9 KB | 603,0 KB | −%89 |
| Yazı tipi aktarımı | 316,1 KB | 82,5 KB | −%74 |
| İlk yük JS (gzip) | 210,9 KB | 203,4 KB | −%4 |
| Toplam JS (gzip) | 210,6 KB | 245,7 KB | +%17 |
| DOM düğümü, ilk ekran | 2.996 | 547 | −%82 |
| DOM düğümü, kaydırma sonrası | 25.396 | 687 | −%97 |
| Kart çizim sayısı, arama | 2.000 | 74 | −%96 |
| Kart çizim sayısı, favori | 200 | 1 | −%99,5 |
| INP, arama | 192 ms | 24 ms | −%88 |
| Uzun görev, arama | 18 | 0 | −%100 |
| INP, favori | 96 ms | 48 ms | −%50 |
| INP, hesaplama | 1.008 ms | < 16 ms | −%98 |
| Uzun görev, hesaplama | 1 | 0 | −%100 |
| Engelleme süresi, hesaplama | 949 ms | 0 ms | −%100 |
| LCP, ürün detayı | 1.476 ms | 864 ms | −%41 |
| CLS, ürün detayı | 0,070 | 0,000 | −%100 |
| Görsel aktarımı, ürün detayı | 399,4 KB | 5,9 KB | −%99 |
| Katalog → siparişler | 1.269 ms | 399 ms | −%69 |
| Siparişler → katalog | 229 ms | 140 ms | −%39 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x işlemci yavaşlatma, 10 Mbps / 40 ms ağ, 5 koşunun medyanı.</sub>

<!-- sonuclar:bitis -->

Tablo `pnpm olc && pnpm olc:tablo` ile üretilir. Yöntem ve sınırlar: [ADR 0005](belgeler/kararlar/0005-olcum-yontemi.md).

Tabloyu okurken:

- TTFB aynı sunucudan geldiği için iki sürümde de aynıdır.
- Hızlı sürümün toplam JS boyutu daha büyüktür. Arka plan işçisi kendi Zod kopyasını taşır; TanStack Query, Virtual, Zustand ve Comlink de eklenir. İlk açılışta inen JS bu eklere rağmen biraz azalır; kazancın asıl kaynağı etkileşim ve veri tarafıdır.
- Katalog açılışındaki engelleme süresi neredeyse aynıdır. 10.000 ürünün ayrıştırılıp Zod ile doğrulanması hâlâ ana iş parçacığındadır; arka plan işçisi yalnızca siparişlerin sahibidir.
- Boyutlara `react-dom/profiling` dahildir; olağan yayın paketi daha küçüktür ([ADR 0004](belgeler/kararlar/0004-profil-derlemesi.md)).
- Ürün görselleri çizimden üretildiği için gerçek fotoğraftan daha iyi sıkışır.

## Ekran görüntüleri

### Yavaş ve hızlı sürüm yan yana

Aynı arama, aynı sonuç. Ölçüm çubuğundaki çizim ve düğüm sayılarına bakın.

![Aynı aramanın yavaş ve hızlı sürümdeki hali](belgeler/ekran-goruntuleri/karsilastirma-koyu.png)

### Masaüstü

| Katalog | Ürün detayı |
| :-: | :-: |
| ![Katalog, koyu tema](belgeler/ekran-goruntuleri/katalog-koyu.png) | ![Ürün detayı, koyu tema](belgeler/ekran-goruntuleri/ayrinti-koyu.png) |
| **Sipariş paneli** | **Ağır hesaplama** |
| ![Sipariş paneli, koyu tema](belgeler/ekran-goruntuleri/pano-koyu.png) | ![Hesaplama ekranı, koyu tema](belgeler/ekran-goruntuleri/hesaplama-koyu.png) |

### Açık tema

| Katalog | Sipariş paneli |
| :-: | :-: |
| ![Katalog, açık tema](belgeler/ekran-goruntuleri/katalog-acik.png) | ![Sipariş paneli, açık tema](belgeler/ekran-goruntuleri/pano-acik.png) |
| ![Ürün detayı, açık tema](belgeler/ekran-goruntuleri/ayrinti-acik.png) | ![Hesaplama ekranı, açık tema](belgeler/ekran-goruntuleri/hesaplama-acik.png) |

### Mobil

| Katalog | Siparişler | Detay | Açık tema |
| :-: | :-: | :-: | :-: |
| ![Mobil katalog](belgeler/ekran-goruntuleri/mobil-katalog-koyu.png) | ![Mobil sipariş paneli](belgeler/ekran-goruntuleri/mobil-pano-koyu.png) | ![Mobil ürün detayı](belgeler/ekran-goruntuleri/mobil-ayrinti-koyu.png) | ![Mobil katalog, açık tema](belgeler/ekran-goruntuleri/mobil-katalog-acik.png) |

## Teknikler

Hızlı sürüm, yavaş sürümün kopyasından başladı. Her teknik ayrı bir adımda uygulandı; her tablo bir önceki adıma göre farkı gösterir.

### 1. Liste sanallaştırma

**Sorun:** Sonsuz kaydırma binlerce kartı DOM'da biriktirir. **Çözüm:** Katalog ve sipariş tablosu yalnızca görünen satırları çizer. [Ayrıntı](belgeler/teknikler/01-sanallastirma.md)

<!-- 01-sanallastirma:baslangic -->

| Metrik | Önce | Sonra | Fark |
| :-- | --: | --: | --: |
| DOM düğümü, ilk ekran | 2.996 | 480 | −%84 |
| DOM düğümü, kaydırma sonrası | 25.396 | 651 | −%97 |
| INP, arama | 200 ms | 128 ms | −%36 |
| INP, favori | 104 ms | 72 ms | −%31 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x işlemci yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- 01-sanallastirma:bitis -->

### 2. Rota bazlı kod bölme

**Sorun:** Beş sayfa ve `lodash`'in tamamı tek dosyada gelir. **Çözüm:** `React.lazy` ve `Suspense` ile sayfa parçaları, tipli küçük yardımcılar. [Ayrıntı](belgeler/teknikler/02-kod-bolme.md)

<!-- 02-kod-bolme:baslangic -->

| Metrik | Önce | Sonra | Fark |
| :-- | --: | --: | --: |
| FCP, katalog | 704 ms | 388 ms | −%45 |
| İlk yük JS (gzip) | 222,3 KB | 190,6 KB | −%14 |
| Toplam JS (gzip) | 222,1 KB | 202,2 KB | −%9 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x işlemci yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- 02-kod-bolme:bitis -->

### 3. Yeniden çizim iyileştirmesi

**Sorun:** Tek bağlam, bir yıldız tıklamasında bütün kartları çizer. **Çözüm:** Zustand seçicileri, `memo`, `useMemo` ve durumu kullanıldığı yere indirmek. [Ayrıntı](belgeler/teknikler/03-yeniden-cizim.md)

<!-- 03-yeniden-cizim:baslangic -->

| Metrik | Önce | Sonra | Fark |
| :-- | --: | --: | --: |
| Kart çizim sayısı, arama | 200 | 234 | +%17 |
| Kart çizim sayısı, favori | 20 | 1 | −%95 |
| INP, arama | 136 ms | 136 ms | değişmedi |
| INP, favori | 64 ms | 64 ms | değişmedi |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x işlemci yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- 03-yeniden-cizim:bitis -->

### 4. Ertelenmiş arama

**Sorun:** Her tuş 10.000 ürünü filtreleyip ızgarayı çizene kadar bekler. **Çözüm:** `useDeferredValue`, geciktirilmiş adres ve önceden kurulmuş arama dizini. [Ayrıntı](belgeler/teknikler/04-ertelenmis-arama.md)

<!-- 04-ertelenmis-arama:baslangic -->

| Metrik | Önce | Sonra | Fark |
| :-- | --: | --: | --: |
| Kart çizim sayısı, arama | 234 | 74 | −%68 |
| INP, arama | 136 ms | 24 ms | −%82 |
| Uzun görev, arama | 9 | 0 | −%100 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x işlemci yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- 04-ertelenmis-arama:bitis -->

### 5. Arka plan işçisi

**Sorun:** Gruplama ve yeniden örnekleme hesabı ana iş parçacığını bir saniyeden uzun kilitler. **Çözüm:** Sipariş verisinin sahibi Comlink ile konuşan bir arka plan işçisidir. [Ayrıntı](belgeler/teknikler/05-arka-plan-iscisi.md)

<!-- 05-arka-plan-iscisi:baslangic -->

| Metrik | Önce | Sonra | Fark |
| :-- | --: | --: | --: |
| INP, hesaplama | 1.232 ms | < 16 ms | −%99 |
| Uzun görev, hesaplama | 1 | 0 | −%100 |
| Engelleme süresi, hesaplama | 1.172 ms | 0 ms | −%100 |
| Katalog → siparişler | 1.669 ms | 1.544 ms | −%7 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x işlemci yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- 05-arka-plan-iscisi:bitis -->

### 6. Görsel iyileştirmesi

**Sorun:** 210 piksellik karta 1600x1200 JPEG iner ve içerik kayar. **Çözüm:** AVIF/WebP, `srcset`, sabit oran, `loading` ve `fetchpriority`. [Ayrıntı](belgeler/teknikler/06-gorseller.md)

<!-- 06-gorseller:baslangic -->

| Metrik | Önce | Sonra | Fark |
| :-- | --: | --: | --: |
| LCP, katalog | 3.096 ms | 1.292 ms | −%58 |
| CLS, katalog | 0,175 | 0,000 | −%100 |
| Aktarılan veri, katalog | 4.770,5 KB | 824,7 KB | −%83 |
| LCP, ürün detayı | 1.456 ms | 1.096 ms | −%25 |
| CLS, ürün detayı | 0,070 | 0,000 | −%100 |
| Görsel aktarımı, ürün detayı | 399,1 KB | 5,9 KB | −%99 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x işlemci yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- 06-gorseller:bitis -->

### 7. Sorgu önbelleği ve ön getirme

**Sorun:** Her gezinme veriyi baştan çeker ve doğrular. **Çözüm:** TanStack Query önbelleği, üzerine gelme ve odaklanma ile kod ve veri ön getirmesi. [Ayrıntı](belgeler/teknikler/07-sorgu-onbellegi.md)

<!-- 07-sorgu-onbellegi:baslangic -->

| Metrik | Önce | Sonra | Fark |
| :-- | --: | --: | --: |
| Katalog → siparişler | 1.447 ms | 404 ms | −%72 |
| Siparişler → katalog | 234 ms | 156 ms | −%33 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x işlemci yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- 07-sorgu-onbellegi:bitis -->

### 8. Yazı tipi iyileştirmesi

**Sorun:** Yedi tam yazı tipi dosyası geç keşfedilir ve metni gizler. **Çözüm:** Türkçe alt küme, değişken yazı tipi, `preload`, `font-display: swap`. [Ayrıntı](belgeler/teknikler/08-yazi-tipleri.md)

<!-- 08-yazi-tipleri:baslangic -->

| Metrik | Önce | Sonra | Fark |
| :-- | --: | --: | --: |
| LCP, katalog | 1.228 ms | 1.112 ms | −%9 |
| FCP, katalog | 448 ms | 444 ms | −%1 |
| Aktarılan veri, katalog | 836,5 KB | 602,9 KB | −%28 |
| Yazı tipi aktarımı | 316,1 KB | 82,5 KB | −%74 |
| LCP, ürün detayı | 1.028 ms | 896 ms | −%13 |

<sub>2026-11-30, Chromium 159.0.8154.6, Apple M1, 4x işlemci yavaşlatma, 10 Mbps / 40 ms ağ, 3 koşunun medyanı.</sub>

<!-- 08-yazi-tipleri:bitis -->

## Mimari

```mermaid
flowchart LR
  subgraph paketler
    yapilandirma["yapilandirma<br/>tsconfig, eslint, vite, tailwind"]
    arayuz["arayuz<br/>değişken, bileşen, ölçüm çubuğu"]
    veri["veri<br/>üretici, şema, sorgu, istatistik"]
  end
  varlik["betikler/varlik-uret<br/>veri, görsel, yazı tipi"]
  subgraph yavas["uygulamalar/yavas"]
    yavasAna["Ana iş parçacığı<br/>bağlam, istek, hesap"]
  end
  subgraph hizli["uygulamalar/hizli"]
    hizliAna["Ana iş parçacığı<br/>Query, Virtual, Zustand"]
    isci["Arka plan işçisi<br/>siparişler, yeniden örnekleme"]
    hizliAna <-->|Comlink| isci
  end
  yapilandirma --> arayuz & veri
  arayuz --> yavas & hizli
  veri --> yavas & hizli
  veri --> varlik
  varlik --> yavas & hizli
  yavas & hizli --> site[".site<br/>GitHub Pages"]
  site --> olcum["olcumler<br/>Playwright, Lighthouse CI"]
  olcum --> sonuc["sonuclar/*.json"]
  sonuc --> oku["README ve belge tabloları"]
```

Uygulama içi katmanlar özellik dilimli düzendedir: `uygulama → sayfalar → ozellikler → varliklar → ortak`. Ters yöndeki içe aktarmaları ESLint engeller.

## Teknolojiler

- React 19, TypeScript (strict), Vite 7, React Router 7
- Tailwind CSS 4, Radix UI, class-variance-authority
- TanStack Query, TanStack Virtual, Zustand, Zod, Comlink
- Vitest, Testing Library, Playwright, axe-core
- Storybook 10, ESLint, Prettier, Husky, lint-staged, commitlint
- Lighthouse CI, web-vitals, size-limit, GitHub Actions, GitHub Pages

## Kurulum

Node 22.12 veya üstü ve pnpm 10 gerekir.

```bash
pnpm i
pnpm gelistir
```

| Komut | İş |
| :-- | :-- |
| `pnpm gelistir` | Veri ve görselleri üretir, iki uygulamayı 5173 ve 5174 portlarında açar |
| `pnpm derle` | İki uygulamayı derler, `.site` klasörünü hazırlar |
| `pnpm sun` | `.site` klasörünü `http://127.0.0.1:4173/perf-lab/` adresinde sunar |
| `pnpm olc` | Derlenmiş iki uygulamayı ölçer, `olcumler/sonuclar/son.json` yazar |
| `pnpm olc:tablo` | README ve belge tablolarını günceller |
| `pnpm test` | Birim ve bütünleşik testleri, kapsam eşiği %80 |
| `pnpm uctan-uca` | Playwright akışları ve erişilebilirlik testleri |
| `pnpm boyut` | Paket bütçesi |
| `pnpm temizlik` | Yorum ve console taraması |
| `pnpm ekran-goruntuleri` | README görsellerini yeniden üretir |
| `pnpm vitrin` | Bileşen kütüphanesi |

Playwright için bir kez `pnpm exec playwright install chromium` gerekir.

## Klasör yapısı

```text
perf-lab/
├── uygulamalar/
│   ├── yavas/             bilerek yavaş sürüm
│   └── hizli/             sekiz teknik uygulanmış sürüm
├── paketler/
│   ├── arayuz/            bileşenler, değişkenler, Storybook
│   ├── veri/              tohumlu üretici, şemalar, sorgular, istatistik
│   └── yapilandirma/      tsconfig, ESLint, Vite, Tailwind ayarları
├── olcumler/              ölçüm senaryoları, sunucu, sonuclar/*.json
├── testler/               iki sürümün ortak bütünleşik ve uçtan uca testleri
├── betikler/              temizlik taraması, varlık üretimi, tablo, ekran görüntüsü
├── site/                  GitHub Pages karşılama sayfası
├── belgeler/
│   ├── kararlar/          mimari karar kayıtları
│   ├── teknikler/         teknik notları
│   └── ekran-goruntuleri/ README görselleri
└── .github/workflows/     kalite, lighthouse, yayin
```

## Mimari kararlar

- [0001: pnpm çalışma alanıyla tek depo](belgeler/kararlar/0001-tek-depo.md)
- [0002: Hızlı sürüm, yavaş sürümün kopyasından başlar](belgeler/kararlar/0002-baslangic-kopyasi.md)
- [0003: Derleme zamanında üretilen sabit veri](belgeler/kararlar/0003-sabit-veri-kumesi.md)
- [0004: Yayın derlemesinde React profil ölçümü](belgeler/kararlar/0004-profil-derlemesi.md)
- [0005: Ölçüm yöntemi](belgeler/kararlar/0005-olcum-yontemi.md)
- [0006: Durum yerleşimi](belgeler/kararlar/0006-durum-yerlesimi.md)
- [0007: Siparişler arka plan işçisinde yaşar](belgeler/kararlar/0007-siparislerin-sahibi-isci.md)
- [0008: Araç sürümleri](belgeler/kararlar/0008-arac-surumleri.md)
- [0009: GitHub Pages üzerinde yönlendirme](belgeler/kararlar/0009-pages-yonlendirmesi.md)
- [0010: Yorumsuz kod](belgeler/kararlar/0010-yorumsuz-kod.md)
- [0011: Tasarım değişkenleri](belgeler/kararlar/0011-tasarim-degiskenleri.md)
- [0012: Üretilen görseller ve yazı tipleri](belgeler/kararlar/0012-uretilen-gorseller.md)

## Lisans

Tescilli yazılım, tüm hakları saklıdır. Ayrıntılar için [LICENSE](LICENSE).

Geist ve JetBrains Mono yazı tipleri SIL Open Font License ile dağıtılır; üçüncü taraf paketler kendi lisanslarına tabidir.
