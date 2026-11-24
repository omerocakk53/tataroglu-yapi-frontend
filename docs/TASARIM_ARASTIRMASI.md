# Tasarım Araştırması — Tataroğlu Yapı

> 24.11.2026 · Instagram akışına bağlı içerik kaldırıldı; tasarım sıfırdan, sektör örneklerine dayanıyor.
> Kaynaklar: [Glow](https://glow.team/blog/best-construction-website-designs), [Website Unpacked](https://websiteunpacked.com/construction-website-design), [Routeless](https://www.routeless.io/blog/best-construction-websites), [Peak Digital](https://peakdigital.online/web-design/construction-website-design-best-practices), [Moda](https://moda.app/blog/construction-website-design), [INSIDEA](https://insidea.com/blog/marketing/architecture-firms/best-web-design-ideas/), [Framer](https://framerwebsites.com/blog/architecture-firm-website-design)

## 1. İncelenen örnekler ve alınan dersler

| Örnek | Yaptığı şey | Tataroğlu Yapı'ya uygulama |
|---|---|---|
| **Turner** | Hero'da “Ne inşa etmek istiyorsunuz?” sorusu ve ayrı yollar | İlk ekranda **Bireysel / Kurumsal** iki kapı |
| **DPR Construction** | İnsanı/ekibi öne çıkaran yakın çekim + büyük tipografi | İnsanı değil işi öne çıkar; ama “tek ekip, tek muhatap” mesajı güçlü |
| **Bechtel** | Dramatik endüstriyel görsel + çok büyük başlık | Hero'da ölçek hissi; görsel yerine tipografi + grid kompozisyon |
| **Mortenson** | Hero hemen altında isimli projeler, sektör/konum filtresi | Projeler ilk ekrandan sonra gelir, filtreler kategori bazlıdır |
| **HITT** | Net konumlandırma + sert rakamlar | Rakamlar **onaylanana kadar** sayaç olarak konmaz; metin bazlı güven ifadeleri kullanılır |
| **THE Remodel Group** | Süreç ve risk azaltma vaadi, sabit fiyat/tek direktör | “Anahtar teslim, tek muhatap, şeffaf süreç” bloğu |
| **Renovate / Dark** | Koyu hero, iletişim bilgisi üstte | Koyu mor zemin + header'da görünür telefon/teklif butonu |
| **OMA / BIG (mimari)** | Büyük tipografik navigasyon, editoryal kapak, grid | Grid tabanlı, editoryal yerleşim; abartılı hareket yok |
| **Peak Digital** | Sürekli teklif CTA'sı, tıklanabilir telefon, filtrelenebilir proje kütüphanesi | Sticky CTA + proje kartları + her sayfada teklif yolu |

## 2. Ortak başarı kalıpları

1. **İş önce, şirket sonra.** Proje/kanıt hero'nun hemen altında.
2. **Risk karşılayan bilgi.** Yıl, kapsam, süreç, sertifika, referans — “kalite” lafından daha güçlü.
3. **Her kitleye ayrı kapı.** Müşteri, yatırımcı, tedarikçi aynı sayfada kaybolmasın.
4. **Net tek eylem.** “Teklif Al” her sayfada tekrar eder; telefon mobilde tıklanabilir.
5. **Hız ve gerçek fotoğraf.** WebP/AVIF, mobil öncelik, stok görsel yok.
6. **Kısıtlı hareket.** Subtle reveal; dekoratif animasyon güveni zedelemesin.

## 3. Tataroğlu Yapı için tasarım yönü

### Görsel dil
- **Koyu editoryal + endüstriyel sadelik:** Koyu mor (`#56183C`) zeminlar, kırık beyaz (`#F6F7FA`) sayfa, mavi (`#386280`) eylem, açık mavi (`#60A8DB`) vurgu.
- **Tipografi:** Başlıklarda güçlü geometrik *Manrope* (veya *Archivo*), gövdede *Inter*. Türkçe karakter desteği zorunlu.
- **Grid:** 12 kolonlu, belirgin ince çizgiler (1px `#BAD5E9`), modüler boşluklar.
- **Görseller:** Henüz gerçek proje fotoğrafı yok → geometrik/soyut yer tutucular. Vektör çizgi desenleri, cesur tipografi. Gerçek fotoğraf gelince yer tutucular değiştirilecek.
- **Hareket:** Yalnızca scroll reveal ve hover geçişleri.

### Sayfa kompozisyonu (ana sayfa)

1. **Header** — Logo (683 pxorijinal), minimal menü, her zaman görünür **Teklif Al** butonu.
2. **Hero** — Koyu mor zemin, dev başlık: “Temelden teslime, tek ekip.” Altında iki kapı: *Konut & Yaşam Alanları* / *Kurumsal & Taahhüt*.
3. **Güven şeridi** — Kuruluş, proje, alan, ekip için **rakam yerine ifade** (onay gelene kadar): “Yılların saha deneyimi”, “Tamamlanan işler”, “Geniş hizmet alanı”, “Tek muhatap”.
4. **Projelerimiz** — 3 kart; durum rozeti, konum/kategori etiketi, filtreye giden link. Instagram kapakları kullanılmıyor.
5. **Neler Yapıyoruz** — 6 hizmet kartı, ikon + 2 satır; her biri detay sayfasına gidecek.
6. **İki kitle, iki yol** — Bireysel ve kurumsal için ayrı açıklama + CTA.
7. **Süreç** — 5 adım: Keşif → Proje → Onay → İnşaat → Teslim.
8. **Neden biz** — Zamanında teslim, kalite, şeffaflık, güvenli şantiye.
9. **İletişim CTA** — Koyu zemin, telefon/WhatsApp/e-posta + form.link
10. **Footer** — Hızlı linkler, adres, yasal bağlantılar.

### Bilinçli olarak yapılmayanlar
- Instagram gönderi/highlight embed'i veya akışı.
- Instagram'dan çekilen proje kapakları.
- Uydurma proje sayısı / metrekare / kuruluş yılı.
- Stok “baretli işçi” görselleri.

## 4. Referans inceleme: şenergyd.com (Şener Gayrimenkul)

Site bir gayrimenkul firması sitesi olsa da premium kurumsal tasarım dili Tataroğlu Yapı'ya doğrudan uyarlanabilir.

### Gözlemlenen yapı

- **Koyu hero + carousel:** 3 slayt, tam ekran görsel, üstte eyebrow, altında büyük başlık, açıklama ve iki CTA (altın buton + metin linki). Slayt sayacı (`01 / 03`), oklar, “SCROLL” göstergesi.
- **Numaralı bölüm sistemi:** `01 / SEÇİMİNİZ`, `02 / DENEYİM`, `03 / UZMANLIK` gibi kicker'lar; sayfa bir editoryal dergi gibi ilerliyor.
- **Tipografi:** Manrope + DM Sans; başlıklarda büyük, **italik vurgulu** kelimeler (“yakışan”, “hikâyesi”, “danışmanlık”).
- **Kategori kartları:** Görsel + overlay + `01 / YAŞAM` etiketi + başlık + açıklama + “Portföyü Gör ↗”.
- **Deneyim bloğu:** Koyu kart içinde orbital/soyut grafik; metin + tek CTA.
- **Hizmet grid'i:** Açık zemin, `01 / 02 / 03` numaraları, kısa başlık + 2 satır açıklama.
- **CTA bandı:** Koyu zemin, büyük başlık, tek altın buton.
- **Detaylar:** İnce gürültü (noise) katmanı, üst ilerleme çubuğu, header'da ghost “Bizi Arayın” butonu, mobilde ayrı menü.

### Tataroğlu Yapı'ya uyarlama

| Şener | Tataroğlu |
|---|---|
| Altın vurgu | Marka mavisi `#386280` / açık mavi `#60A8DB` |
| Koyu mor/siyah hero | Koyu mor `#56183C` zemin |
| İtalik vurgulu başlıklar | Aynı tipografik ritim, Türkçe karakterli Manrope |
| `01 / SEÇİMİNİZ` kicker'ları | `01 / PROJELERİMİZ`, `02 / HİZMETLERİMİZ`, `03 / SÜRECİMİZ` |
| 3 kategori kartı | Konut / Ticari / Kentsel Dönüşüm kartları |
| Scroll progress + noise | Aynı ince detaylar, abartılmadan |
| Carousel | Şimdilik tek hero (gerçek proje fotoğrafı gelince slayt eklenebilir) |

> Kritik: Şener'deki görseller Unsplash stock. Biz **stok görsel kullanmayacağız**; yer tutucu olarak grid/çizgi/soyut kompozisyon kullanılacak.

## 5. Sonraki faz
- Tailwind v4 token'ları kurulduktan sonra bileşenler (`Button`, `ProjectCard`, `ServiceCard`, `SectionHeading`) shadcn/ui mantığında ayrı dosyalara alınacak.
- Gerçek proje fotoğrafları ve kurumsal rakamlar gelince yer tutucular değişecek.
