# Performans Analizi — Tataroğlu Yapı

Bu not, Cloudflare tüneli üzerinden dışarı açılan sitenin mobil performansında gözlenen kasmayı inceleyip yapılan iyileştirmeleri kaydeder.

## 1. Tespit edilen darboğazlar

| Sorun | Etkisi |
| --- | --- |
| Tünel Vite **dev sunucusuna** bağlıydı | Her istekte modül dönüşümü, HMR websocket'i ve onlarca küçük JS isteği oluşuyordu. |
| Slider görselleri optimize edilmemişti | 4 kampanya görseli toplam **12,43 MB** (~4,3 / 3,6 / 3,2 / 1,3 MB); 2250–2806 px genişlikteydi. |
| Arka plan videosu `preload="auto"` idi | Sayfa açılır açılmaz 2,7 MB'lık video indirilmeye başlıyordu. |
| Leaflet haritası ana pakete dahildi | Harita sadece proje detayında gereksiz yere ilk yüklemeye giriyordu. |
| Medya/asset'lerde önbellek yoktu | Aynı görsel her ziyarette tekrar iniyordu. |
| Quick Tunnel tek bağlantı kullanıyor | `ha-connections: 1`; hesapsız tünelde tek origin bağlantısı mevcut. |

## 2. Yapılan iyileştirmeler

### Sunucu ve tünel
- Frontend artık **production derlemesi** olarak `frontend/dist` klasöründen API tarafından sunuluyor (`api/src/app.js`).
- Tünel `http://localhost:5173` yerine `http://localhost:3001`'e bağlanıyor; Vite dev sunucusu ve HMR trafiği ortadan kalktı.
- `compression` middleware'i ile JSON/CSS/JS gzip olarak gönderiliyor.
- Önbellek başlıkları:
  - `/assets/*` → `public, max-age=31536000, immutable` (Vite hash'li dosyalar).
  - `/uploads`, `/media`, `/api/media` → `public, max-age=86400`.

### Görseller
- 4 büyük slider görseli yerinde sıkıştırıldı (PIL, max 1600 px, JPEG q=78, progressive):
  - **12,43 MB → 1,10 MB**
  - `api/uploads` toplamı **16 MB → 4,7 MB**
- Dosya adları ve API/DB referansları değişmedi; orijinaller geçici yedekte tutuldu.
- Slider görseli mobilde artık gizli değil; `aspect-[16/10] sm:aspect-[4/3] lg:aspect-[4/5]` ile responsive görünüyor.

### Lazy loading / kod bölme
- proje/hizmet/haber kart kapakları: `loading="lazy" decoding="async"`.
- proje detay galerisi ve detay kapağı: `loading="lazy" decoding="async"`.
- admin medya grid'i ve medya seçici thumbnail'ları: `loading="lazy" decoding="async"`.
- slider görseli ilk ekranda olduğu için `loading="eager" decoding="async"` (geciktirilmemeli).
- `ProjectMap` bileşeni `React.lazy` + `Suspense` ile sadece proje detayında yükleniyor.
- Arka plan videosu `preload="metadata"`; otomatik oynatma ve kaydırma senkronizasyonu korunuyor.
- Admin sayfaları zaten rota bazlı `lazy` ile ayrı chunk'larda.

## 3. Ölçüm sonuçları

| Metrik | Önce | Sonra |
| --- | --- | --- |
| Ana JS | ~597 KB | **438,55 KB** (gzip **139,65 KB**) |
| Leaflet | ana pakette | ayrı chunk **150,38 KB** (gzip **44,22 KB**) |
| Ana CSS | ~45 KB | **45,10 KB** (gzip **8,69 KB**) |
| Slider görselleri | 12,43 MB | **1,10 MB** |
| Tüm uploads | 16 MB | **4,7 MB** |
| Arka plan videosu | anında 2,7 MB | metadata önce, gövde gerektiğinde |
| Sunucu | Vite dev + proxy | tek API origin, gzip + cache |

`npm run build` sonrası ana çıktı:

```text
dist/assets/index-DYQCAekv.js       438.55 kB │ gzip: 139.65 kB
dist/assets/index-DV9d1TXV.css       45.10 kB │ gzip:   8.69 kB
dist/assets/ProjectMap-D-WuyPI2.js 150.38 kB │ gzip:  44.22 kB
dist/assets/AdminDashboard-*.js    417.60 kB │ gzip: 118.82 kB  (sadece /admin)
```

## 4. Kalan öneriler

1. **Kalıcı domain için named Cloudflare Tunnel**: quick tunnel tek bağlantı ve garantisizdir. Kendi domain ile birden fazla connector/open origin kurulabilir.
2. **WebP/AVIF türevleri**: mevcut JPEG'ler küçültüldü; tarayıcı desteğine göre WebP üretip `srcset` kullanılabilir.
3. **Video için daha küçük bir loop**: 2,7 MB'lık video mobilde gereksiz; 720p / 10 sn'lik sıkıştırılmış bir versiyon daha iyi olur.
4. Lineer ilerleme ve reveal animasyonları zaten `IntersectionObserver` ve `requestAnimationFrame` ile çalışıyor; ek bir kasma kaynağı değil.
5. Gerçek analytics eklendiğinde LCP/CLS/INP ölçümü yapılmalı; şu an ölçüm `curl` + build çıktısıyla yapıldı.

## 5. Doğrulama komutları

```bash
# Yerel API üzerinden
curl --compressed -s -o /dev/null -w '%{http_code} %{time_total}s\n' http://localhost:3001/
curl -sI http://localhost:3001/assets/index-DYQCAekv.js | grep -i 'cache-control\|content-encoding'

# Tünel üzerinden (mevcut quick domain)
curl --compressed -s -o /dev/null -w '%{http_code} %{time_total}s\n' https://<domain>/

# Build boyutları
cd frontend && npm run build
```
