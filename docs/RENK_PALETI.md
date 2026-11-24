# Tataroğlu Yapı — Renk Paleti

> Kaynak: `public/assets/logo.jpg` — kullanıcı tarafından sağlanan **683×683 px** orijinal Instagram logosu
> Analiz tarihi: 24.11.2026 · Yöntem: Pillow renk kuantizasyonu + HSV + WCAG kontrast hesabı

## 1. Logodan çıkarılan renkler (683 px)

| Renk | Oran | Açıklama |
|---|---|---|
| `#FFFFFF` | ~68% | Zemin / arka plan |
| `#60A8DB` | ~6.5% | Baskın marka mavisi |
| `#56183C` | ~3.4% | Koyu mor (en doygun koyu) |
| `#5A4A75` | ~3.3% | Mor-gri ara ton |
| `#578BC4` | ~2.5% | Orta mavi |
| `#BAD5E9` / `#C3D8EB` | ~2–6% | Açık mavi geçişler |
| `#6F9BC5` | ~2% | Kırık mavi (dekoratif) |

## 2. Kontrast kontrolü (WCAG)

| Kombinasyon | Oran | Karar |
|---|---|---|
| Beyaz / `#60A8DB` | 2.9:1 | ❌ Metin için yetersiz |
| Koyu metin / `#60A8DB` | ~6.6:1 | ✅ Vurgu alanlarında koyu metin |
| Beyaz / `#386280` | 6.5:1 | ✅ Buton ve link |
| Beyaz / `#2F536B` | ~8:1 | ✅ Hover / aktif |
| Beyaz / `#56183C` | 13.19:1 | ✅ Koyu zemin + beyaz metin |
| Beyaz / `#5A4A75` | 7.86:1 | ✅ İkincil metin / koyu yüzey |
| Koyu metin / `#C3D8EB` | 12.12:1 | ✅ Açık kart zeminleri |

**Kural:** Açık mavi `#60A8DB` buton zemininde beyaz metinle kullanılmaz; eylem renkleri koyulaştırılmış `#386280` / `#2F536B` kullanılır.

## 3. Nihai palet

| Rol | Hex | Kullanım |
|---|---|---|
| **Primary** | `#386280` | Buton, link, aktif menü, odak halkası |
| **Primary hover** | `#2F536B` | Hover / active |
| **Primary light** | `#60A8DB` | İkon, vurgu çizgisi, grafik serisi |
| **Primary soft** | `#C3D8EB` | Açık kart zeminleri, hover arka planı |
| **Secondary** | `#56183C` | Koyu hero/footer, başlık, admin sidebar |
| **Secondary soft** | `#5A4A75` | Alt başlık, ikincil metin |
| **Accent** | `#6F9BC5` | Rozet, dekoratif çizgi, ikincil grafik |
| **Border** | `#BAD5E9` | Kart kenarlığı, ayırıcı |
| **Surface** | `#F6F7FA` | Sayfa zeminı |
| **Text** | `#111827` | Gövde metni |
| **White** | `#FFFFFF` | Kart zeminı / koyu yüzey metni |

## 4. CSS değişkenleri (`src/index.css`)

```css
:root {
  --color-primary: #386280;
  --color-primary-hover: #2f536b;
  --color-primary-light: #60a8db;
  --color-primary-soft: #c3d8eb;
  --color-secondary: #56183c;
  --color-secondary-soft: #5a4a75;
  --color-accent: #6f9bc5;
  --color-border: #bad5e9;
  --color-surface: #f6f7fa;
  --color-text: #111827;
  --color-white: #ffffff;
}
```

## 5. Tailwind v4 token önerisi

```css
@import "tailwindcss";

@theme {
  --color-brand-50: #eef6fc;
  --color-brand-100: #c3d8eb;
  --color-brand-300: #60a8db;
  --color-brand-500: #578bc4;
  --color-brand-700: #386280;
  --color-brand-800: #2f536b;
  --color-plum-700: #5a4a75;
  --color-plum-900: #56183c;
  --color-line: #bad5e9;
}
```

## 6. Kullanım notları

- Hero/footer: `#56183C` zemin + beyaz metin (13.19:1).
- Buton: `#386280` zemin + beyaz metin (6.5:1); hover `#2F536B`.
- Açık mavi zeminlerde (`#60A8DB`, `#C3D8EB`) beyaz metin kullanma.
- Admin: sidebar `#56183C`, aktif menü `#386280`, grafikler `#60A8DB` + `#6F9BC5`.
- Logo artık 683 px; yine de ileride vektör (SVG) gelirse favicon ve baskı için kullanılacak.
