# Frontend

React 19 (JSX) + Vite iskeleti.

## Çalıştırma

```bash
npm install
npm run dev
```

http://localhost:5173

## Notlar

- Arayüz: Tailwind CSS v4 + `lucide-react` ikonları; tasarım referansı [`docs/TASARIM_ARASTIRMASI.md`](./docs/TASARIM_ARASTIRMASI.md).
- Renk token'ları `src/index.css` içinde `@theme` bloğunda tanımlı.
- Site Instagram akışına/görsellerine bağlı değildir; tek marka görseli `public/assets/logo.jpg`.
- `/api` istekleri `vite.config.js` üzerinden `http://localhost:3001`'e proxy edilir.
