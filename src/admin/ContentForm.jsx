import { useState } from 'react'
import { WandSparkles } from 'lucide-react'
import {
  AdvancedJson,
  Field,
  Hint,
  ImageField,
  Input,
  Panel,
  Repeatable,
  Select,
  Textarea,
  Toggle,
} from './ui/Form'

const metaFields = {
  project: [
    ['category', 'Kategori', 'Örn. Konut, Ticari, Kentsel Dönüşüm'],
    ['location', 'Konum', 'Mahalle / ilçe / şehir bilgisi; harita başlığında görünür'],
    ['lat', 'Harita enlemi', 'Örn. 40.800732 · detay sayfasındaki haritayı konumlandırır'],
    ['lng', 'Harita boylamı', 'Örn. 29.431471 · harita konumunu tamamlar'],
    ['year', 'Yıl', 'Proje yılı'],
    ['area', 'Alan', 'Örn. 12.000 m²'],
    ['scope', 'Kapsam', 'Proje kapsamı'],
    ['client', 'İşveren', 'Paylaşılabilirse işveren adı'],
    ['status', 'Durum', 'Devam Ediyor / Tamamlandı'],
  ],
  service: [['icon', 'İkon', 'Kartta gösterilecek lucide ikonu']],
  article: [
    ['category', 'Kategori', 'Örn. Süreç, Hizmet'],
    ['date', 'Tarih', 'Yayın tarihi'],
  ],
  reference: [],
}

const iconOptions = ['House', 'Building2', 'RefreshCcw', 'KeyRound', 'ClipboardList', 'Ruler']

function slugify(text) {
  return String(text || '')
    .toLocaleLowerCase('tr-TR')
    .replaceAll('ı', 'i')
    .replaceAll('ğ', 'g')
    .replaceAll('ü', 'u')
    .replaceAll('ş', 's')
    .replaceAll('ö', 'o')
    .replaceAll('ç', 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const labels = {
  project: 'Proje',
  service: 'Hizmet',
  article: 'Haber',
  reference: 'Referans',
}

// Admin rotaları çoğul koleksiyon adı kullanır (projects, news);
// form ve API tekil içerik tipi bekler (project, article).
const kindMap = {
  projects: 'project',
  services: 'service',
  news: 'article',
  articles: 'article',
  references: 'reference',
}

export default function ContentForm({ type, value, onSave, saving }) {
  const kind = kindMap[type] || type
  const label = labels[kind] || 'İçerik'
  const [item, setItem] = useState(() => structuredClone(value || {}))
  const meta = item.meta || {}
  const patchMeta = (changes) => setItem((current) => ({ ...current, meta: { ...current.meta, ...changes } }))

  return (
    <div className="space-y-6">
      <Panel
        title={`${label} bilgileri`}
        hint="Ziyaretçiye görünen temel alanlar. Slug benzersiz olmalıdır."
        description="Slug, detay sayfasının adresini belirler; mevcut kaydı düzenlerken değiştirmeyin."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Başlık" hint="Kartlarda ve detay sayfasında görünen ad.">
            <Input value={item.title || ''} onChange={(e) => setItem({ ...item, title: e.target.value })} />
          </Field>
          <Field label="Slug" hint="Benzersiz URL anahtarı; başlıktan otomatik oluşturabilirsiniz.">
            <div className="flex items-center gap-2">
              <Input value={item.slug || ''} onChange={(e) => setItem({ ...item, slug: e.target.value })} />
              <button
                type="button"
                onClick={() => setItem({ ...item, slug: slugify(item.title) })}
                title="Başlıktan slug oluştur"
                className="shrink-0 rounded-sm border border-brand-300 p-2.5 text-brand-700 hover:bg-brand-50"
              >
                <WandSparkles className="h-4 w-4" />
              </button>
              <Hint text="Türkçe karakterleri sadeleştirip boşlukları tireye çevirir." />
            </div>
          </Field>
        </div>
        <Field label="Kısa özet" hint="Liste kartlarında görünen 1–2 cümlelik açıklama.">
          <Textarea rows={3} value={item.summary || ''} onChange={(e) => setItem({ ...item, summary: e.target.value })} />
        </Field>
        <Field label="Detay metni" hint="Detay sayfasında gövde olarak görünür. Paragrafları boş satırla ayırın.">
          <Textarea rows={8} value={item.body || ''} onChange={(e) => setItem({ ...item, body: e.target.value })} />
        </Field>
      </Panel>

      {(metaFields[kind] || []).length > 0 && (
        <Panel
          title="Ek bilgiler"
          hint="Kartlarda rozet, detay sayfasında bilgi kutusu ve harita olarak gösterilir."
          description="Konum ile enlem/boylam doldurulursa proje detayında harita açılır. Boş alanlar gizlenir."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {metaFields[kind].map(([key, fieldLabel, hint]) => (
              <Field key={key} label={fieldLabel} hint={hint}>
                {key === 'icon' ? (
                  <Select value={meta.icon || 'Ruler'} onChange={(e) => patchMeta({ icon: e.target.value })}>
                    {iconOptions.map((icon) => <option key={icon}>{icon}</option>)}
                  </Select>
                ) : (
                  <Input value={meta[key] || ''} onChange={(e) => patchMeta({ [key]: e.target.value })} />
                )}
              </Field>
            ))}
          </div>
        </Panel>
      )}

      <Panel
        title="Görsel galerisi"
        hint="Projeler, hizmetler ve haberler için birden fazla görsel ekleyin."
        description="Görseller detay sayfasında yatay kaydırmalı olarak gösterilir. Sıra numarası küçük olan önce gelir."
      >
        <Repeatable
          label="Galeri görselleri"
          hint="Medya paneline yükleyebilir veya /uploads/... yolunu yazabilirsiniz."
          value={item.gallery || []}
          onChange={(gallery) => setItem({ ...item, gallery })}
          create={() => ({ src: '', alt: '', order: (item.gallery?.length || 0) + 1 })}
          addLabel="Görsel ekle"
        >
          {(image, patch) => (
            <>
              <ImageField
                label="Galeri görseli"
                hint="JPEG, PNG, WebP, AVIF veya GIF; en fazla 5 MB."
                value={image.src || ''}
                onChange={(src) => patch({ src })}
              />
              <Field label="Görsel açıklaması" hint="Kaydırmalı galeride alt yazı ve erişilebilirlik için.">
                <Input value={image.alt || ''} onChange={(e) => patch({ alt: e.target.value })} />
              </Field>
              <Field label="Sıra" hint="Küçük numara önce görünür.">
                <Input type="number" value={image.order || 0} onChange={(e) => patch({ order: Number(e.target.value) })} />
              </Field>
            </>
          )}
        </Repeatable>
      </Panel>

      <Panel
        title="Görsel ve yayın"
        hint="Kapak görseli medya sayfasından yüklenir; yayın durumu içeriğin görünürlüğünü belirler."
        description="Görsel yoksa otomatik soyut yer tutucu gösterilir."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <ImageField
            label="Kapak görseli"
            hint="Medya paneline yükleyebilir veya /uploads/... yolunu yazabilirsiniz."
            value={item.cover?.src || ''}
            onChange={(src) => setItem({ ...item, cover: { ...item.cover, src } })}
          />
          <Field label="Görsel açıklaması" hint="Erişilebilirlik ve SEO için kısa açıklama.">
            <Input value={item.cover?.alt || ''} onChange={(e) => setItem({ ...item, cover: { ...item.cover, alt: e.target.value } })} />
          </Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Yayın durumu" hint="Taslak içerik ziyaretçilere gösterilmez.">
            <Select value={item.status || 'published'} onChange={(e) => setItem({ ...item, status: e.target.value })}>
              <option value="published">Yayında</option>
              <option value="draft">Taslak</option>
            </Select>
          </Field>
          <Field label="Sıralama" hint="Küçük numara önce görünür.">
            <Input type="number" value={item.order || 0} onChange={(e) => setItem({ ...item, order: Number(e.target.value) })} />
          </Field>
        </div>
        <Toggle
          checked={Boolean(item.featured)}
          onChange={(featured) => setItem({ ...item, featured })}
          label="Öne çıkan"
          hint="Öne çıkan kayıtlar listelerde daha üstte gösterilir."
        />
      </Panel>

      <div className="space-y-4">
        <button
          type="button"
          onClick={() => onSave(item)}
          disabled={saving}
          className="rounded-sm bg-brand-700 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-60"
        >
          {saving ? 'Kaydediliyor…' : `${label} kaydet`}
        </button>
        <AdvancedJson value={item} onSave={onSave} />
      </div>
    </div>
  )
}
