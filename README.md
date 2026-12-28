# Frontend

React 19 (JSX) + Vite + Tailwind CSS v4.

## Çalıştırma (API olmadan — varsayılan)

```bash
npm install
npm run dev
```

`VITE_API_URL` tanımlı değilse site **statik modda** çalışır:

- `/api/site`, `/api/pages/home` gibi hiçbir arka uç isteği atılmaz (Vercel’de 404 oluşmaz).
- Site ayarları, menü, slider, 10 sayfa, proje/hizmet/haber detayları `src/data/static-content.json` içindeki güncel veritabanı yedeğinden anında yüklenir.
- Slider, kapak ve galeri görselleri `public/uploads/` altında barındırılır.
- `/admin` paneli içerikleri görüntüler ancak **salt okunurdur** (kaydetme/yükleme isteği göndermez, nasıl açılacağını açıklar).

## Tek link değişimi ile API’ye bağlanma

Mevcut API ve admin kodları korunmuştur. Tek bir ortam değişkeni tüm siteyi yeniden canlı API’ye bağlar:

### Vercel’de

1. Vercel → projeniz → **Settings → Environment Variables** bölümüne gidin.
2. Şu değişkeni ekleyin:
   - **Name:** `VITE_API_URL`
   - **Value:** `https://api-alan-adiniz.com/api` (yalnızca domain yazsanız da sonda `/api` yoksa otomatik eklenir)
   - **Environments:** Production (ve isterseniz Preview)
3. **Save** deyip **Deployments → Redeploy** ile siteyi yeniden dağıtın (Vite ortam değişkenlerini derleme sırasında pakete gömer).

API’yi kapatıp tekrar statik moda dönmek için `VITE_API_URL` değerini boşaltıp yeniden dağıtmanız yeterlidir.

> **CORS notu:** API farklı bir domaindeyse backend’de `CLIENT_URL` ortam değişkeni Vercel alan adınızı (ör. `https://projeniz.vercel.app`) içermelidir. Cross-origin API modunda görseller de otomatik olarak API adresinden yüklenir.

### Yerelde canlı API ile çalışma

`.env.local` dosyası oluşturun:

```bash
# Seçenek 1: Vite proxy (vite.config.js /api -> http://localhost:3001)
VITE_API_URL=/api

# Seçenek 2: Doğrudan API adresi
# VITE_API_URL=http://localhost:3001/api
```

Ardından `cd ../api && npm run dev` ile API’yi, `npm run dev` ile frontend’i başlatın.

## Statik içeriği güncelleme (API üzerinden içerik değiştiğinde)

Yerelde API ve MongoDB çalışırken:

```bash
npm run sync-content
```

Bu komut API’den site ayarlarını, tüm sayfaları, projeleri, hizmetleri, haberleri, referansları ve `/api/uploads` listesini çeker; görselleri `public/uploads/` içine indirir ve `src/data/static-content.json` dosyasını yeniler. Ardından değişiklikleri GitHub’a push edin; Vercel yeni statik içerikle dağıtır.

Farklı bir API adresinden aktarmak için:
`API_URL=https://api-alan-adiniz.com/api ADMIN_API_KEY=... npm run sync-content`

## Vercel ayarları

- `vercel.json` içindeki rewrite kuralı sayesinde `/projelerimiz/mustafapasa-1` gibi alt sayfalar doğrudan açıldığında veya yenilendiğinde `index.html` sunulur.
- Build komutu: `npm run build`, çıktı klasörü: `dist` (Vite preset).

## Yapı

- `src/App.jsx` — route tanımları (public + `/admin/*`)
- `src/lib/api.js` — `VITE_API_URL` anahtarına göre statik/API seçimi, `mediaUrl`, `apiGet`, `apiWrite`, `apiUpload`
- `src/lib/staticData.js` — API route’larıyla uyumlu yerel veri okuyucu (hiç ağ isteği yapmaz)
- `src/data/static-content.json` — veritabanından alınmış içerik paketi
- `scripts/sync-static-content.mjs` — çalışan API’den statik paketi yenileyen betik
- `src/components/Layout.jsx` — public header/footer, scroll progress, motion geçişleri
- `src/pages/PageRoute.jsx` — sayfa verisini yükler, hero + bölümleri render eder
- `src/components/sections.jsx` — bölüm tiplerini bileşenlere eşler
- `src/admin/` — yönetim paneli (TanStack Table + Recharts)
