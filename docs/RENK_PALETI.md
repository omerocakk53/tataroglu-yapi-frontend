# Tataroğlu Yapı — Renk Paleti

> Kaynak: `public/assets/logo.jpg` (Instagram profil fotoğrafı, 150×150 px)
> Analiz tarihi: 24.11.2026 · Yöntem: Pillow ile renk kuantizasyonu + HSV doygunluk filtresi + WCAG kontrast hesabı

## 1. Logodan çıkarılan ham renkler

| Renk | Oran (tam görsel) | Kullanım alanı |
|---|---|---|
| `#FFFFFF` | ~52% | Zemin / arka plan |
| `#61A5D3` | ~6% | Baskın mavi (logo detayı) |
| `#512B4C` | ~5% | Koyu mor (logo detayı) |
| `#707DA1` | ~5% | Kırık lacivert-gri |
| `#9EB5CE` / `#B4C9DE` | ~4–12% | Açık mavi geçişler |
| `#CAE1F2` | ~4% | Çok açık mavi |
| `#574A6C` | ~10% (merkez) | Mor-gri ara ton |

> JPEG sıkıştırması ve 150 px çözünürlük nedeniyle değerler yaklaşıktır. Müşteriden vektör logo gelirse renkler yeniden ölçülmeli.

## 2. Kontrast kontrolü (WCAG)

| Kombinasyon | Oran | Değerlendirme |
|---|---|---|
| Beyaz / `#61A5D3` | 2.68:1 | ❌ Metin için yetersiz |
| Koyu metin / `#61A5D3` | 6.62:1 | ✅ Vurgu alanında koyu metin kullanılmalı |
| Beyaz / `#2C5F88` | 6.78:1 | ✅ Buton/link için uygun |
| Beyaz / `#512B4C` | 11.67:1 | ✅ Koyu bölüm + beyaz metin |
| `#512B4C` / Beyaz | 11.67:1 | ✅ Başlık metni |
| Beyaz / `#707DA1` | 4.09:1 | ⚠️ Sınırda; büyük metinde kullanılabilir |
| Koyu metin / `#CAE1F2` | 13.15:1 | ✅ Açık yüzey |

**Kural:** `#61A5D3` doğrudan buton rengi olarak kullanılmayacak; butonlarda koyulaştırılmış `#2C5F88` kullanılacak.

## 3. Nihai palet

| Rol | Renk | Hex | Kullanım |
|---|---|---|---|
| **Primary** | Koyu marka mavisi | `#2C5F88` | Butonlar, linkler, aktif menü, form odak |
| **Primary hover** | Daha koyu mavi | `#244F73` | Hover / active durumları |
| **Primary light** | Marka mavisi | `#61A5D3` | İkon, vurgu çizgisi, grafik, hero aksanı |
| **Primary soft** | Açık mavi | `#CAE1F2` | Kart zeminleri, hover arka planı |
| **Secondary** | Koyu mor | `#512B4C` | Koyu hero/footer, başlıklar, admin sidebar |
| **Secondary soft** | Mor-gri | `#574A6C` | Alt başlıklar, koyu yüzey ikincil metin |
| **Muted** | Kırık lacivert-gri | `#707DA1` | Yan metin, rozet, ikincil bilgi |
| **Border** | Açık gri-mavi | `#B4C9DE` | Kart kenarlıkları, ayırıcılar |
| **Surface** | Kırık beyaz | `#F6F7FA` | Sayfa zeminı, hafif kartlar |
| **Text** | Koyu ink | `#111827` | Gövde metni |
| **White** | Beyaz | `#FFFFFF` | Kart zeminı, koyu yüzey üzerinde metin |

## 4. CSS değişkenleri

Dosya: `src/index.css`

```css
:root {
  --color-primary: #2c5f88;
  --color-primary-hover: #244f73;
  --color-primary-light: #61a5d3;
  --color-primary-soft: #cae1f2;
  --color-secondary: #512b4c;
  --color-secondary-soft: #574a6c;
  --color-muted: #707da1;
  --color-border: #b4c9de;
  --color-surface: #f6f7fa;
  --color-text: #111827;
  --color-white: #ffffff;
}
```

## 5. Tailwind v4 geçişi için token önerisi

Tailwind kurulduğunda `src/index.css` içinde:

```css
@import "tailwindcss";

@theme {
  --color-brand-50: #f6f9fc;
  --color-brand-100: #cae1f2;
  --color-brand-300: #61a5d3;
  --color-brand-600: #2c5f88;
  --color-brand-700: #244f73;
  --color-plum-700: #574a6c;
  --color-plum-900: #512b4c;
  --color-slate-brand: #707da1;
  --color-line: #b4c9de;
}
```

## 6. Kullanım notları

- Kurumsal/koyu alanlarda `#512B4C` zemin + beyaz metin kullanılabilir (11.67:1).
- Açık mavi `#61A5D3` arka planında **beyaz metin kullanma**; koyu metin tercih et.
- Mor ve mavi birlikte kullanılırken moru başlık/koyu alan, maviyi eylem/vurgu olarak konumlandır.
- Admin dashboard: sidebar `#512B4C`, aktif menü `#2C5F88`, grafik serileri `#61A5D3` / `#707DA1`.
