# Frontend

React 19 (JSX) + Vite + Tailwind CSS v4.

## Çalıştırma

```bash
npm install
npm run dev
```

- Site: http://localhost:5173
- Admin: http://localhost:5173/admin
- `/api` istekleri `vite.config.js` üzerinden `http://localhost:3001`'e proxy edilir. Admin panelindeki API anahtarı varsayılan olarak `local-dev-key` kullanır; paneldeki alanla değiştirilebilir.

## Yapı

- `src/App.jsx` — route tanımları (public + `/admin/*`)
- `src/components/Layout.jsx` — public header/footer, scroll progress, motion geçişleri
- `src/pages/PageRoute.jsx` — API'den sayfa çeker, hero + bölümleri render eder
- `src/components/sections.jsx` — API bölüm tiplerini bileşenlere eşler
- `src/admin/` — yönetim paneli (TanStack Table + Recharts)

## Özellikler

- Tüm metin ve bölüm sırası API'den gelir; frontend'de sabit içerik yoktur.
- Açılışta full-screen loading, sayfa geçişlerinde `motion` animasyonu, veri yüklenirken skeleton ekranı vardır.
- Admin panelinde sayfalar, projeler, hizmetler, haberler, referanslar, site ayarları ve medya alan bazlı formlarla yönetilir; her alanın hover açıklaması vardır. Ham JSON düzenleyici yalnızca "Gelişmiş" bölümünde yedek olarak durur.
- Admin modülleri lazy-load edilir; public ilk yük ağır dashboard kütüphanelerini indirmez.
- Site Instagram akışına/görsellerine bağlı değildir; tek marka görseli `public/assets/logo.jpg`.
- Tasarım referansı: [`docs/TASARIM_ARASTIRMASI.md`](./docs/TASARIM_ARASTIRMASI.md)
