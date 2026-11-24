# Tataroğlu Yapı — Web Sitesi Ön Hazırlık & Site Haritası

> Sürüm: v1.1 · Tarih: 24.11.2026 · Durum: Kararlar onaylandı, içerik detayları bekleniyor
> Kaynak: @tatarogluyapi Instagram profili + sektör örnekleri (Tulpar Global, Doğuş İnşaat, Salman Construction, İLK Construction, Firat Projects, Şafak Doğuş, Nur-Ak, Trust Construction)

---

## 0. Onaylanan Kararlar

| Karar | Sonuç |
|---|---|
| Menüdeki proje bölümünün adı | **Projelerimiz** |
| Mustafapaşa 1 / Çayırova 1 | **İnşaat projeleri** (satış kampanyası değil) → Projelerimiz altında yer alacak |
| Site odağı | **Bireysel konut alıcıları + kurumsal işverenler (B2C + B2B)** |
| Marka ilişkisi | `tataroglugrup.com.tr` ile **ilgili değil**; Tataroğlu Yapı bağımsız marka olarak kurgulanacak |

---

## 1. Araştırma Özeti

### Tataroğlu Yapı'nın mevcut dijital izi

- **Instagram:** [@tatarogluyapi](https://www.instagram.com/tatarogluyapi/) — 1.201 takipçi.
- **Biyografi:** “Tataroğlu Grup’un İnşaat sektöründeki alt markasıdır. Kampanyalarımız: **Mustafapaşa 1**, **Çayırova 1**.”
- Kullanıcı doğrulamasına göre bu iki isim **gerçek inşaat projeleridir**; satış ilanı olarak değil, proje tanıtım sayfası olarak kurgulanır. Instagram'da “kampanya” kelimesi kullanılsa da site dilinde **“Projelerimiz”** terimi tutarlı şekilde kullanılacak.
- Marka, teknoloji toptan ticareti yapan `tataroglugrup.com.tr` ile bağlantılı değildir. Biyografide geçen “Tataroğlu Grup” ifadesi netleşirse Hakkımızda metnine eklenebilir; şimdilik kurumsal metinde **Tataroğlu Yapı** kimliği öne çıkar.

> Not: İnternette “Tataroğlu İnşaat” adıyla farklı firmalar da çıkıyor (1967 kuruluşlu Manisa/Denizli firması, Avcılar/Kadıköy adresleri vb.). Bunların bu siteyle ilgisi **doğrulanmadı**; kuruluş yılı ve geçmiş projeler sizden gelecek bilgilerle eklenecek.

### İncelenen inşaat firmalarının ortak site iskeleti

| Bölüm | Neredeyse tüm firmalarda var | Yorum |
|---|---|---|
| Ana Sayfa | ✅ | Hero + öne çıkan projeler + hizmetler + güven rakamları + CTA |
| Hakkımızda / Biz Kimiz | ✅ | Tarihçe, misyon-vizyon, yönetim mesajı |
| Projeler | ✅ | **Devam Eden** ve **Tamamlanan** ayrımı standart hale gelmiş |
| Hizmetler / Faaliyet Alanları | ✅ | Kartlar + her hizmetin detay sayfası |
| Süreç / Nasıl Çalışıyoruz | ⚠️ Yarısında | B2B güveni artırıyor, eklmeli |
| Referanslar / Çözüm Ortakları | ⚠️ Çoğunda | Logo grid + sertifikalar |
| Haberler / Blog | ⚠️ Çoğunda | Proje duyuruları + şantiye günlüğü |
| Kariyer | ⚠️ Büyük firmalarda | 2. fazda eklenebilir |
| İletişim + KVKK/Çerez | ✅ | Form, WhatsApp, harita, yasal metinler zorunlu |

### Öne çıkan iyi uygulamalar (siteye yansıtacağız)

- Proje kartlarında **konum + durum rozeti + ilerleme yüzdesi** (Tulpar, İLK).
- “Yıl / Proje sayısı / m² / Ortak sayısı” gibi **rakamlarla güven bandı** (Tulpar, Nur-Ak).
- Proje detayında **teknik bilgi kutusu**: konum, yıl, alan, kapsam, müşteri, durum.
- Her sayfada **görünür telefon + WhatsApp CTA** (Tulpar, İLK).
- Mobil öncelikli, hızlı galeri (WebP), breadcrumb ve `sitemap.xml`.

---

## 2. Site Haritası (Ağaç Yapısı)

```
ANA SAYFA  (/)
│
├── HAKKIMIZDA  (/hakkimizda)
│   ├── Biz Kimiz / Marka Hikâyemiz
│   ├── Tarihçe (zaman çizelgesi)
│   ├── Misyon, Vizyon & Değerler
│   ├── Yönetim / Kurucu Mesajı
│   ├── Ekibimiz
│   └── Neden Tataroğlu Yapı? (Kalite & Güven)
│
├── PROJELERİMİZ  (/projelerimiz)
│   ├── Devam Eden Projeler  (/projelerimiz/devam-eden)
│   ├── Tamamlanan Projeler  (/projelerimiz/tamamlanan)
│   ├── Mustafapaşa 1  (/projelerimiz/mustafapasa-1)
│   ├── Çayırova 1     (/projelerimiz/cayirova-1)
│   └── Proje Detay Şablonu  (/projelerimiz/[proje-slug])
│       ├── Proje Hikâyesi
│       ├── Teknik Bilgiler
│       ├── Galeri / Video
│       └── Benzer Projeler
│   (liste sayfasında ayrıca Konut / Ticari / Kentsel Dönüşüm filtreleri)
│
├── HİZMETLERİMİZ — NELER YAPIYORUZ?  (/hizmetlerimiz)
│   ├── Konut & Villa İnşaatı
│   ├── Kentsel Dönüşüm
│   ├── Anahtar Teslim İnşaat
│   ├── Ticari & Endüstriyel Yapılar
│   ├── Proje Yönetimi & Şantiye Şefliği
│   └── Yenileme & Restorasyon
│   (her hizmetin kendi detay sayfası + ilgili projeler + teklif CTA'sı olur)
│
├── SÜRECİMİZ — NASIL ÇALIŞIYORUZ?  (/surecimiz)
│   (Keşif & Teklif → Proje & Onaylar → Sözleşme → İnşaat → Teslim)
│
├── REFERANSLAR  (/referanslar)
│   (Çözüm ortakları, tedarikçiler, sertifikalar, müşteri görüşleri)
│
├── HABERLER & DUYURULAR  (/haberler)
│   └── Haber Detay  (/haberler/[slug])
│
├── KARİYER  (/kariyer)  ← opsiyonel, 2. faz
│
├── İLETİŞİM  (/iletisim)
│   (Form · Telefon · WhatsApp · E-posta · Adres & Harita · Çalışma saatleri)
│
└── YASAL
    ├── KVKK Aydınlatma Metni  (/kvkk)
    ├── Çerez Politikası  (/cerez-politikasi)
    └── Gizlilik & Kullanım Koşulları  (/gizlilik)
```

### Ana menü (5–6 madde)

`Ana Sayfa` · `Hakkımızda` · **Projelerimiz** · `Hizmetlerimiz` · `Haberler` · `İletişim`

- **Referanslar** footer'da ve Hakkımızda içinde; **Sürecimiz** Hizmetlerimiz altında da bağlanabilir.
- Mustafapaşa 1 ve Çayırova 1, ayrı bir “Kampanyalar” sekmesi açılmadan doğrudan **Projelerimiz** listesinde ve ana sayfada öne çıkarılacak.

---

## 3. Sayfa Sayfa İçerik Planı

### 3.1 Ana Sayfa (`/`)

1. **Hero** — Tam ekran proje/shantiye görseli, kısa slogan (örn. “Güçlü temeller, kalıcı değer.”), 2 CTA: `Projelerimizi Keşfet` / `Teklif Al`.
2. **Güven bandı** — Kuruluş yılı, tamamlanan proje, toplam m², ekip/ortak sayısı *(rakamlar onay bekliyor)*.
3. **Biz Kimiz** — 2 paragraf + görsel + “Daha Fazla” bağlantısı.
4. **Neler Yapıyoruz** — 4–6 hizmet kartı (ikon + kısa açıklama + detay linki).
5. **Projelerimiz** — Öne çıkan 3 proje kartı: **Mustafapaşa 1**, **Çayırova 1** ve bir tamamlanan proje; görsel, konum, Devam Eden/Tamamlanan rozeti, ilerleme çubuğu, “Projeyi İncele”.
6. **Kimler İçin Çalışıyoruz? (çift odak)** — İki kolon:
   - *Bireysel alıcılar:* konut projeleri, plan/metrekare bilgileri, yerinde inceleme talebi.
   - *İşveren & yatırımcılar:* taahhüt, anahtar teslim, referanslar, teklif talebi.
7. **Sürecimiz** — 5 adımlı yatay akış.
8. **Neden Tataroğlu Yapı?** — Zamanında teslim, kalite, şeffaflık, güvenli şantiye.
9. **Referanslar** — Logo şeridi.
10. **Instagram / Haberler** — Son proje gönderileri veya haber kartları.
11. **CTA + Footer** — Telefon/WhatsApp, adres, hızlı linkler, yasal bağlantılar.

### 3.2 Hakkımızda (`/hakkimizda`)

- Hero + “Tataroğlu Yapı” marka vurgusu.
- Biz kimiz / neden kurulduk (bağımsız marka kimliği).
- Tarihçe zaman çizelgesi.
- Misyon, vizyon, değerler.
- Yönetim mesajı + ekip (fotoğraf varsa).
- Kalite anlayışı, iş güvenliği, çözüm ortakları.
- İletişim CTA'sı.

### 3.3 Projelerimiz (`/projelerimiz`)

- Üstte filtreler: **Tümü / Devam Eden / Tamamlanan**; ikinci seviyede kategori (Konut, Ticari, Kentsel Dönüşüm…).
- Kart grid: proje görseli, ad, konum, yıl, durum rozeti, “Projeyi İncele”.
- **Proje detay şablonu** (Mustafapaşa 1 ve Çayırova 1 dahil tüm projeler):
  - Hero galeri + proje adı/konum.
  - Bilgi kutusu: **Konum · Başlangıç–Bitiş · Alan (m²) · Kapsam · Durum · Müşteri**.
  - Proje hikâyesi ve mimari/teknik özellikler.
  - Galeri (drone çekimleri, şantiye süreci, teslim sonrası).
  - “Benzer Projeler” + “Bu proje hakkında görüşmek için iletişime geçin”.

### 3.4 Hizmetlerimiz (`/hizmetlerimiz`)

- “Neler yapıyoruz?” başlığı, 6 ana hizmet kartı.
- Hizmet detay sayfası: açıklama, kapsam maddeleri, nasıl çalışıyoruz, ilgili projeler, teklif formuna yönlendirme.

### 3.5 Sürecimiz (`/surecimiz`)

5 adım, her adımda kısa açıklama + ikon + çıktı (örn. “Keşif & Teklif → Ücretsiz ön değerlendirme”).

### 3.6 Referanslar (`/referanslar`)

- Marka/tedarikçi logoları, tamamlanan iş ortakları, varsa sertifika ve ödüller, müşteri yorumları.

### 3.7 Haberler (`/haberler`)

- Proje lansmanları, şantiye haberleri, sektör duyuruları; detay sayfası + Instagram gönderisi gömme.

### 3.8 İletişim (`/iletisim`)

- Form alanları: Ad Soyad, Telefon, E-posta, Proje Türü, Mesaj, **KVKK onay kutusu**.
- Tıklanabilir telefon / WhatsApp butonu, e-posta, adres, Google Harita, çalışma saatleri.
- İsterseniz “proje dosyası yükleme” (PDF/görsel) eklenebilir.

### 3.9 Yasal sayfalar

- KVKK Aydınlatma Metni, Çerez Politikası, Gizlilik/Kullanım Koşulları — form kullandığımız için **KVKK metni şart**.

---

## 4. Teknik & SEO Notları

- Türkçe, okunabilir URL'ler (`/projelerimiz/mustafapasa-1`), her sayfada benzersiz meta title/description ve Open Graph görseli.
- Mobil öncelikli responsive tasarım; görseller WebP/AVIF + lazy loading.
- `sitemap.xml`, `robots.txt`, canonical etiketleri, breadcrumb.
- `schema.org` işaretlemesi: `Organization`/`LocalBusiness` ve proje sayfaları için `Article`/`CreativeWork`.
- Google Search Console + Analytics kurulumu.
- Instagram akışı doğrudan ağır embed yerine hafif bir çözümle (gönderi kartları / API) entegre edilmeli.
- Tüm fotoğrafların kullanım izni ve yüksek çözünürlüklü kaynağı (drone dahil) hazırlanmalı.

---

## 5. Önerilen Çalışma Sırası

1. ✅ Site haritası ve menü adı onayı (**tamamlandı**).
2. ⏳ Proje ve kurumsal bilgilerin toplanması (bölüm 6).
3. Ana sayfa + proje detay için **wireframe / tasarım taslağı**.
4. Arayüz tasarımı (renk, tipografi, görsel dil).
5. Front-end geliştirme + içerik girişi + test + yayın.

---

## 6. Hâlâ Netleştirilmesi Gereken Bilgiler

1. **Mustafapaşa 1 ve Çayırova 1 detayları:** Şehir/ilçe, toplam alan (m²), kaç birim/bina, başlangıç ve bitiş tarihi, şu anki durum (yüzde kaç tamamlandı), müşteri/ işveren (paylaşılabilirse), satışa yönelik mi yoksa işveren için mi yapılıyor?
2. **Kurumsal bilgiler:** Kuruluş yılı, tamamlanan proje sayısı, toplam inşaat alanı, ekip büyüklüğü, adres, telefon, e-posta, çalışma saatleri.
3. **Marka varlıkları:** Logo (vektör: SVG/AI/PDF), renk paleti, font, fotoğraf/drone arşivi, kurucu/yönetici fotoğrafı.
4. **Instagram biyografisindeki “Tataroğlu Grup” ifadesi:** Hakkımızda sayfasında bahsedilmeli mi, yoksa metinden çıkarılmalı mı?
5. **Referanslar:** Paylaşılabilir çözüm ortağı/tedarikçi logo ve sertifikalar var mı?
6. **İletişim tercihi:** Form gelen talepler hangi e-posta/telefona iletilsin? WhatsApp numarası ayrı mı?

> Bu bilgiler geldiğinde site haritası kesinleşir ve wireframe aşamasına geçilebilir.
