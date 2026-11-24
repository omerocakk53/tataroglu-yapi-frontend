# Tataroğlu Yapı — Teknoloji & Kütüphane Araştırması

> Tarih: 24.11.2026 · Sürümler npm registry ve kaynak sitelerden o gün kontrol edildi.
> Karar: Frontend **React 19 (JSX) + Vite**, Backend **Node.js + Express 5**, DB **MongoDB (Mongoose 9)**.

---

## 1. Kütüphane Önerileri

### 1.1 Ziyaretçi yüzü (public site)

Site “kurumsal + görsel ağırlıklı + güven odaklı” olduğu için ağır bir admin kütüphanesiyle değil, **hafif ve özelleştirilebilir** bir yapıyla kurulmalı.

| Katman | Öneri | Neden |
|---|---|---|
| Styling | **Tailwind CSS v4** | Hızlı, tutarlı, responsive; shadcn/Magic UI ile aynı ekosistem |
| Bileşen (kod sizde) | **shadcn/ui** (Base UI veya Radix tabanlı) | MIT, erişilebilir, bileşen kodu repoda; markaya göre serbestçe değiştirilebilir |
| Hazır “profesyonel” bloklar | **Untitled UI React** (ücretsiz MIT katmanı) veya **HeroUI** | Figma ile uyumlu, profesyonel marketing/proje kartı blokları; HeroUI npm paketi, Untitled UI CLI ile kod sizde |
| Animasyon (ölçülü) | **motion** (eski adı Framer Motion) + **Magic UI** ücretsiz efektleri | Hero geçişleri, scroll reveal; onaylandı, abartılmamalı |
| İkon | **lucide-react** | Hafif, tutarlı, shadcn ile uyumlu |
| Routing | **react-router-dom** | Sayfa yapısı `/projelerimiz/:slug` için standart |
| Form | **react-hook-form + zod** | İletişim/teklif formu, doğrulama, KVKK onayı |
| Veri çekme | **TanStack Query** | API'den proje/haber listeleri, cache ve loading durumları |
| SEO | **react-helmet-async** + manuel meta/OG | SPA olduğu için meta yönetimi şart; ileride prerender/SSR değerlendirilir |

> **Dikkat:** Vite + React SPA ilk yüklemede HTML'de içerik az olur. Google için `react-helmet-async`, canonical, `sitemap.xml` ve JSON-LD şart; güçlü SEO istenirse ileride prerender (örn. `vite-plugin-ssr`) veya Next.js'e geçiş gündeme alınabilir. Şu an istenen stack korunuyor.

### 1.2 Admin / dashboard

Kullanıcı önerisiyle uyumlu:

- **shadcn/ui + Tailwind** → aynı tasarım dili, kod sizde, erişilebilir.
- **TanStack Table** → projeler/haberler/mesajlar listeleri, filtreleme, sıralama.
- **Recharts** → basit dashboard grafikleri (mesaj trendi, proje durumu dağılımı).
- **sonner** → bildirim/toast.
- **react-hook-form + zod** → admin formları.
- **date-fns** → tarih formatları (tr locale).
- Alternatif (daha hazır ama daha “material” görünümlü): **Mantine** veya **Ant Design**. Önerilen: shadcn/ui.

### 1.3 Backend / API

| İhtiyaç | Kütüphane |
|---|---|
| HTTP | **Express 5** (kuruldu) |
| MongoDB | **Mongoose 9** (kuruldu) |
| CORS / env | **cors**, **dotenv** (kuruldu) |
| Doğrulama | **zod** (request body/params) |
| Güvenlik | **helmet**, **express-rate-limit** |
| Dosya yükleme | **multer** + API sunucusunda yerel `uploads/` klasörü (Cloudinary tercih edilmedi) |
| Admin girişi | **JWT** + **bcryptjs** (veya cookie tabanlı oturum) |
| E-posta | **nodemailer** veya **Resend** (form bildirimleri) |
| Log | **pino** veya **morgan** |
| API dokümantasyonu | **swagger-ui-express** (opsiyonel) |

> Şu an `api/` klasöründe yalnızca çekirdek paketler var; yukarıdaki ekler kütüphane onayından sonra eklenecek.

---

## 2. İnşaat Firması Tasarımlarından Çıkarılacak Dersler

Kaynaklar: [Glow — 12 Best Construction Website Designs](https://glow.team/blog/best-construction-website-designs), [Whitelam — 15 Best Construction Websites 2026](https://whitelam.media/insights/best-construction-company-websites-2026), [Routeless — 15 Design Examples](https://www.routeless.io/blog/best-construction-websites), [Nivo Digital](https://nivo.co.uk/inspiration/best-construction-websites), [Fourseven Media](https://foursevenmedia.co.uk/blog/posts/15-best-construction-website-examples-in-2025), [Colorlib](https://colorlib.com/wp/construction-company-website-examples).

| Örnek | Yapılan iyi şey | Tataroğlu Yapı'ya uygulama |
|---|---|---|
| **Turner** | Tek ana sayfada farklı kitlelere ayrı kapı (“proje / kariyer / gelecek”) | “Kimler İçin Çalışıyoruz?” bloğunu **Bireysel** ve **Kurumsal** olarak iki ayrı CTA ile güçlendir |
| **Mortenson** | Hero'nun hemen altında isimli projeler; sektör ve konuma göre filtre | Projelerimiz sayfasında **Devam Eden / Tamamlanan + Konut / Ticari / Kentsel Dönüşüm** filtresi |
| **HITT** | Net konumlandırma cümlesi + rakamlar (ciro, tekrar iş oranı, ofis) | Güven bandında kuruluş yılı, proje sayısı, m², ekip — **gerçek rakamlarla** |
| **Clark** | Hero görsellerinin tamamı gerçek proje sayfasına bağlı | Ana sayfa hero ve proje kartları tıklanabilir, doğrudan proje detayına gitsin |
| **Hensel Phelps** | Galeri yerine vaka analizi: sorun → çözüm → sonuç | Proje detay şablonunda “Zorluk / Yaklaşım / Sonuç” alanları |
| **Neil Kelly** | Güven rakamları hero'da; bütçe riskini karşılayan garanti/promise | Hero'da “Zamanında teslim / anahtar teslim / garanti” vaadi (doğrulanabilir ise) |
| **Brasfield & Gorrie** | İlk ekranda sektör sekmeleri | Hero altında **Konut / Ticari / Kentsel Dönüşüm** sekmeleri |
| **Van Winkle** | Mobilde sabit telefon/WhatsApp butonu | Tüm sayfalarda **sticky WhatsApp + telefon** (özellikle mobil) |
| **Sweenor** | Küçük firma avantajını net anlatır: “tek sözleşme, tek ekip” | Hizmetlerimizde “anahtar teslim, tek muhatap” vurgusu |
| **Baker Roofing** | İki kitle için ayrı site/yol | İki ayrı CTA yolu; ileride gerekirse alt domain/landing sayfası |
| **Ortak** | Gerçek fotoğraf, WebP sıkıştırma, hızlı mobil, net CTA | Stok “baretli işçi” görseli kullanma; kendi şantiye/drone görsellerimiz |

### Görsel dil önerisi (Tataroğlu Yapı)

- **Renk:** Kömür siyahı / koyu grafik + beton-taş tonları (bej, gri) + tek vurgu rengi (terracotta veya çelik mavisi).
- **Tipografi:** Başlıklarda güçlü geometrik/conditions font (örn. *Manrope*, *Sora* veya *Archivo*), gövdede *Inter*. Türkçe karakter desteği şart.
- **Kompozisyon:** Tam genişlik (full-bleed) proje fotoğrafları, ince ayırıcı çizgiler, bol boşluk, minimal gölge, hafif doku/grain.
- **Kartlar:** İnce border, hover'da görsel zoom, durum rozeti (Devam Ediyor / Tamamlandı), ilerleme çubuğu.
- **Hareket:** Scroll reveal ve hero parallax ölçülü; inşaat güvenini zedeleyen abartılı animasyondan kaçınılmalı.
- **Mobil:** Sticky CTA, büyük dokunma alanları, hızlı galeri.

---

## 3. Onaylanan Seçimler (24.11.2026)

1. **Public yüz:** Tailwind v4 + shadcn/ui + hazır profesyonel bloklar (Untitled UI / HeroUI) — onaylandı.
2. **Admin:** shadcn/ui + TanStack Table + Recharts — onaylandı.
3. **Animasyon:** `motion` + Magic UI ücretsiz efektleri — onaylandı (ölçülü kullanım).
4. **Görseller:** Cloudinary yerine API sunucusunda yerel `uploads/` klasörü — onaylandı. `multer` ile yükleme, WebP dönüşümü önerilir.
5. **SEO:** Şimdilik SPA + `react-helmet-async` + JSON-LD; ileride prerender/SSR değerlendirilecek.
