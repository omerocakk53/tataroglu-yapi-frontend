import { useState } from 'react'
import { ChevronDown, ChevronUp, Trash2 } from 'lucide-react'
import {
  AdvancedJson,
  Field,
  Input,
  Panel,
  Repeatable,
  Select,
  StringList,
  Textarea,
} from './ui/Form'

const sectionTypes = [
  ['intro', 'Görsel kartlar'],
  ['grid', 'Hizmet ızgarası'],
  ['steps', 'Süreç adımları'],
  ['split', 'İki kolon'],
  ['text', 'Metin bloğu'],
  ['stats', 'Bilgi kutuları'],
  ['cta', 'Çağrı bloğu'],
  ['collection', 'API listesi'],
]

const iconOptions = ['House', 'Building2', 'RefreshCcw', 'KeyRound', 'ClipboardList', 'Ruler']

function newItem(type) {
  switch (type) {
    case 'intro':
      return { no: '', title: '', text: '', art: 'art-1', href: '' }
    case 'grid':
      return { icon: 'Ruler', title: '', text: '', href: '' }
    case 'steps':
      return { no: '', title: '', text: '' }
    case 'split':
      return { label: '', title: '', text: '', cta: { label: '', href: '' } }
    case 'stats':
      return { value: '', label: '', text: '' }
    default:
      return { title: '', text: '' }
  }
}

function newSection(type) {
  const base = { type, kicker: '', title: '', lead: '' }
  if (type === 'intro' || type === 'grid' || type === 'steps' || type === 'split' || type === 'stats') {
    return { ...base, items: [newItem(type)] }
  }
  if (type === 'text') return { ...base, paragraphs: [''] }
  if (type === 'cta') return { ...base, ctas: [{ label: '', href: '', style: 'light' }] }
  if (type === 'collection') return { ...base, source: 'projects', limit: 12 }
  return base
}

function CtaList({ value = [], onChange, label = 'Butonlar' }) {
  return (
    <Repeatable
      label={label}
      hint="Her buton bir etiket ve bağlantı içerir. / ile başlayan bağlantılar site içi, mailto: veya tel: dış bağlantıdır."
      value={value}
      onChange={onChange}
      create={() => ({ label: '', href: '', style: 'primary' })}
      addLabel="Buton ekle"
    >
      {(item, patch) => (
        <>
          <Field label="Etiket" hint="Butonda görünecek metin.">
            <Input value={item.label || ''} onChange={(e) => patch({ label: e.target.value })} placeholder="Örn. Teklif Al" />
          </Field>
          <Field label="Bağlantı" hint="Site içi örnek: /iletisim · E-posta: mailto:info@...">
            <Input value={item.href || ''} onChange={(e) => patch({ href: e.target.value })} placeholder="/iletisim" />
          </Field>
          <Field label="Stil" hint="Birincil dolgulu, çerçeveli, açık veya sade metin bağlantısı.">
            <Select value={item.style || 'primary'} onChange={(e) => patch({ style: e.target.value })}>
              <option value="primary">Birincil</option>
              <option value="ghost">Çerçeveli</option>
              <option value="light">Açık zemin</option>
              <option value="link">Metin bağlantısı</option>
            </Select>
          </Field>
        </>
      )}
    </Repeatable>
  )
}

function ItemFields({ type, item, patch }) {
  if (type === 'intro') {
    return (
      <>
        <Field label="Etiket" hint="Kartın üstünde küçük numara/kategori.">
          <Input value={item.no || ''} onChange={(e) => patch({ no: e.target.value })} placeholder="01 / YAŞAM" />
        </Field>
        <Field label="Başlık" hint="Kart başlığı.">
          <Input value={item.title || ''} onChange={(e) => patch({ title: e.target.value })} />
        </Field>
        <Field label="Açıklama" hint="Kartın altındaki kısa metin.">
          <Input value={item.text || ''} onChange={(e) => patch({ text: e.target.value })} />
        </Field>
        <Field label="Görsel varyantı" hint="Gerçek fotoğraf gelene kadar kullanılacak soyut renk kompozisyonu.">
          <Select value={item.art || 'art-1'} onChange={(e) => patch({ art: e.target.value })}>
            <option value="art-1">Mor → Mavi</option>
            <option value="art-2">Koyu → Açık mavi</option>
            <option value="art-3">Mor gri → Mavi</option>
          </Select>
        </Field>
        <Field label="Bağlantı" hint="Karta tıklandığında gidilecek sayfa.">
          <Input value={item.href || ''} onChange={(e) => patch({ href: e.target.value })} placeholder="/projelerimiz" />
        </Field>
      </>
    )
  }

  if (type === 'grid') {
    return (
      <>
        <Field label="İkon" hint="Hizmet kartında gösterilecek ikon.">
          <Select value={item.icon || 'Ruler'} onChange={(e) => patch({ icon: e.target.value })}>
            {iconOptions.map((icon) => <option key={icon}>{icon}</option>)}
          </Select>
        </Field>
        <Field label="Başlık" hint="Hizmet adı.">
          <Input value={item.title || ''} onChange={(e) => patch({ title: e.target.value })} />
        </Field>
        <Field label="Açıklama" hint="Kısa hizmet açıklaması.">
          <Input value={item.text || ''} onChange={(e) => patch({ text: e.target.value })} />
        </Field>
        <Field label="Bağlantı" hint="Hizmet detay sayfası.">
          <Input value={item.href || ''} onChange={(e) => patch({ href: e.target.value })} />
        </Field>
      </>
    )
  }

  if (type === 'steps') {
    return (
      <>
        <Field label="Numara" hint="Adım numarası; boş bırakılırsa sıra numarası kullanılır.">
          <Input value={item.no || ''} onChange={(e) => patch({ no: e.target.value })} placeholder="01" />
        </Field>
        <Field label="Adım adı" hint="Örn. Keşif, Proje, Onay.">
          <Input value={item.title || ''} onChange={(e) => patch({ title: e.target.value })} />
        </Field>
        <Field label="Açıklama" hint="Bu adımda ne yapıldığını anlatan kısa cümle.">
          <Input value={item.text || ''} onChange={(e) => patch({ text: e.target.value })} />
        </Field>
      </>
    )
  }

  if (type === 'split') {
    return (
      <>
        <Field label="Etiket" hint="Bireysel / Kurumsal gibi üst etiket.">
          <Input value={item.label || ''} onChange={(e) => patch({ label: e.target.value })} />
        </Field>
        <Field label="Başlık" hint="Kolon başlığı.">
          <Input value={item.title || ''} onChange={(e) => patch({ title: e.target.value })} />
        </Field>
        <Field label="Açıklama" hint="Bu kitleye yönelik kısa anlatım.">
          <Textarea rows={3} value={item.text || ''} onChange={(e) => patch({ text: e.target.value })} />
        </Field>
        <Field label="Buton metni" hint="Kolon içindeki bağlantı etiketi.">
          <Input value={item.cta?.label || ''} onChange={(e) => patch({ cta: { ...item.cta, label: e.target.value } })} />
        </Field>
        <Field label="Buton bağlantısı" hint="Butonun gideceği sayfa.">
          <Input value={item.cta?.href || ''} onChange={(e) => patch({ cta: { ...item.cta, href: e.target.value } })} />
        </Field>
      </>
    )
  }

  return (
    <>
      <Field label="Başlık / değer" hint="Öne çıkan bilgi veya kart başlığı.">
        <Input value={item.value ?? item.title ?? ''} onChange={(e) => patch({ value: e.target.value, title: e.target.value })} />
      </Field>
      <Field label="Etiket" hint="Değerin neyi ifade ettiği.">
        <Input value={item.label || ''} onChange={(e) => patch({ label: e.target.value })} />
      </Field>
      <Field label="Açıklama" hint="Küçük açıklama metni.">
        <Input value={item.text || ''} onChange={(e) => patch({ text: e.target.value })} />
      </Field>
    </>
  )
}

function SectionCard({ section, index, onChange, onRemove, onMove }) {
  const [open, setOpen] = useState(index === 0)
  const patch = (changes) => onChange({ ...section, ...changes })
  const typeLabel = sectionTypes.find(([value]) => value === section.type)?.[1] || section.type

  return (
    <div className="rounded-sm border border-line bg-white">
      <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex flex-1 items-center gap-2 text-left"
          title="Bölüm alanlarını aç veya kapat"
        >
          <span className="rounded-sm bg-brand-50 px-2 py-1 font-display text-xs font-bold text-brand-700">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="font-display text-sm font-bold text-plum-900">{typeLabel}</span>
          <span className="truncate text-xs text-plum-700/70">{section.title || 'Başlık yok'}</span>
          {open ? <ChevronUp className="ml-auto h-4 w-4 text-plum-700" /> : <ChevronDown className="ml-auto h-4 w-4 text-plum-700" />}
        </button>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => onMove(-1)} title="Bölümü yukarı taşı" className="rounded-sm border border-line p-1.5 text-plum-700"><ChevronUp className="h-3.5 w-3.5" /></button>
          <button type="button" onClick={() => onMove(1)} title="Bölümü aşağı taşı" className="rounded-sm border border-line p-1.5 text-plum-700"><ChevronDown className="h-3.5 w-3.5" /></button>
          <button type="button" onClick={onRemove} title="Bölümü sil" className="rounded-sm border border-line p-1.5 text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>
        </div>
      </div>

      {open && (
        <div className="space-y-5 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Üst etiket" hint="Örn. 01 / PROJELERİMİZ. Sayfada küçük harflerle görünür.">
              <Input value={section.kicker || ''} onChange={(e) => patch({ kicker: e.target.value })} />
            </Field>
            <Field label="Bölüm başlığı" hint="Yıldız *ile çevrili kelime italik vurgulanır.">
              <Input value={section.title || ''} onChange={(e) => patch({ title: e.target.value })} placeholder="Neler *yapıyoruz*?" />
            </Field>
          </div>
          <Field label="Açıklama" hint="Başlığın altındaki giriş cümlesi.">
            <Textarea rows={2} value={section.lead || ''} onChange={(e) => patch({ lead: e.target.value })} />
          </Field>

          {section.type === 'steps' && (
            <Field label="Görünüm" hint="Koyu zemin vurgulu, açık zemin sade görünüm sağlar.">
              <Select value={section.variant || 'light'} onChange={(e) => patch({ variant: e.target.value })}>
                <option value="light">Açık zemin</option>
                <option value="dark">Koyu mor zemin</option>
              </Select>
            </Field>
          )}

          {section.type === 'collection' && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Liste kaynağı" hint="Hangi API koleksiyonunun listeleneceğini seçin.">
                <Select value={section.source || 'projects'} onChange={(e) => patch({ source: e.target.value })}>
                  <option value="projects">Projeler</option>
                  <option value="services">Hizmetler</option>
                  <option value="articles">Haberler</option>
                  <option value="references">Referanslar</option>
                </Select>
              </Field>
              <Field label="En fazla kayıt" hint="Listede gösterilecek maksimum kayıt sayısı.">
                <Input type="number" min="1" max="50" value={section.limit || 12} onChange={(e) => patch({ limit: Number(e.target.value) })} />
              </Field>
            </div>
          )}

          {section.type === 'text' && (
            <StringList
              label="Paragraflar"
              hint="Her satır ayrı paragraf olarak gösterilir."
              value={section.paragraphs || []}
              onChange={(paragraphs) => patch({ paragraphs })}
              placeholder="Paragraf metni"
            />
          )}

          {['intro', 'grid', 'steps', 'split', 'stats'].includes(section.type) && (
            <Repeatable
              label="Kartlar / satırlar"
              hint="Bölümde tekrarlanan içerikler. Yukarı/aşağı oklarıyla sıralamayı değiştirebilirsiniz."
              value={section.items || []}
              onChange={(items) => patch({ items })}
              create={() => newItem(section.type)}
              addLabel="Satır ekle"
            >
              {(item, patchItem) => <ItemFields type={section.type} item={item} patch={patchItem} />}
            </Repeatable>
          )}

          {section.type === 'cta' && (
            <CtaList value={section.ctas || []} onChange={(ctas) => patch({ ctas })} />
          )}

          {section.type !== 'cta' && (section.ctas?.length || 0) > 0 && (
            <CtaList label="Bölüm butonları" value={section.ctas || []} onChange={(ctas) => patch({ ctas })} />
          )}
        </div>
      )}
    </div>
  )
}

export default function PageForm({ value, onSave, saving }) {
  const [page, setPage] = useState(() => ({ ...value, sections: [...(value.sections || [])] }))
  const hero = page.hero || {}
  const patchHero = (changes) => setPage((current) => ({ ...current, hero: { ...current.hero, ...changes } }))
  const patchSection = (index, next) =>
    setPage((current) => ({
      ...current,
      sections: current.sections.map((section, i) => (i === index ? next : section)),
    }))

  const moveSection = (index, direction) => {
    const target = index + direction
    if (target < 0 || target >= page.sections.length) return
    const sections = [...page.sections]
    ;[sections[index], sections[target]] = [sections[target], sections[index]]
    setPage((current) => ({ ...current, sections }))
  }

  return (
    <div className="space-y-6">
      <Panel
        title="Sayfa kimliği ve SEO"
        hint="Tarayıcı sekmesinde görünen başlık ve arama motoru açıklaması."
        description="Sayfa adı ve SEO bilgileri yönetim için kullanılır."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Sayfa başlığı" hint="Admin listesinde görünen ad.">
            <Input value={page.title || ''} onChange={(e) => setPage({ ...page, title: e.target.value })} />
          </Field>
          <Field label="Slug (değiştirmeyin)" hint="Sayfanın benzersiz adres anahtarı.">
            <Input value={page.slug || ''} readOnly className="bg-surface text-plum-700" />
          </Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="SEO başlığı" hint="Örn. Projelerimiz — Tataroğlu Yapı">
            <Input value={page.seo?.title || ''} onChange={(e) => setPage({ ...page, seo: { ...page.seo, title: e.target.value } })} />
          </Field>
          <Field label="SEO açıklama" hint="Arama sonuçlarında görünen 150-160 karakterlik özet.">
            <Textarea rows={2} value={page.seo?.description || ''} onChange={(e) => setPage({ ...page, seo: { ...page.seo, description: e.target.value } })} />
          </Field>
        </div>
        <Field label="Yayın durumu" hint="Taslak sayfalar ziyaretçilere gösterilmez; admin anahtarıyla görüntülenebilir.">
          <Select value={page.status || 'published'} onChange={(e) => setPage({ ...page, status: e.target.value })}>
            <option value="published">Yayında</option>
            <option value="draft">Taslak</option>
          </Select>
        </Field>
      </Panel>

      <Panel
        title="Üst alan (Hero)"
        hint="Sayfanın en tepesindeki büyük başlık alanı."
        description="Başlıkta *kelime* kullanarak vurgu, satır sonu için Enter kullanabilirsiniz."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Üst etiket" hint="Küçük harflerle yazılan kategori/üst başlık.">
            <Input value={hero.kicker || ''} onChange={(e) => patchHero({ kicker: e.target.value })} />
          </Field>
          <Field label="Görünüm" hint="Koyu zemin marka moru, açık zemin daha sade bir görünümdür.">
            <Select value={hero.variant || 'dark'} onChange={(e) => patchHero({ variant: e.target.value })}>
              <option value="dark">Koyu zemin</option>
              <option value="light">Açık zemin</option>
            </Select>
          </Field>
        </div>
        <Field label="Ana başlık" hint="Yıldız içine alınan kelimeler mavi italik vurgulanır.">
          <Textarea rows={3} value={hero.title || ''} onChange={(e) => patchHero({ title: e.target.value })} placeholder={'Güçlü temeller,\n*kalıcı* değer.'} />
        </Field>
        <Field label="Açıklama" hint="Başlığın altındaki kısa tanıtım metni.">
          <Textarea rows={3} value={hero.lead || ''} onChange={(e) => patchHero({ lead: e.target.value })} />
        </Field>
        <CtaList value={hero.ctas || []} onChange={(ctas) => patchHero({ ctas })} />
      </Panel>

      <Panel
        title="Sayfa bölümleri"
        hint="Bölümleri ekleyin, sıralayın ve her bölümün kendi alanlarını düzenleyin."
        description="Sıra, ziyaretçinin gördüğü sıradır. Oklarla değiştirebilirsiniz."
      >
        <div className="space-y-4">
          {page.sections.map((section, index) => (
            <SectionCard
              key={section._id || index}
              section={section}
              index={index}
              onChange={(next) => patchSection(index, next)}
              onRemove={() => setPage((current) => ({ ...current, sections: current.sections.filter((_, i) => i !== index) }))}
              onMove={(direction) => moveSection(index, direction)}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
          <Field label="Yeni bölüm ekle" hint="Bölüm tipini seçin; varsayılan alanlar otomatik oluşur.">
            <Select
              value=""
              onChange={(e) => {
                if (!e.target.value) return
                setPage((current) => ({ ...current, sections: [...current.sections, newSection(e.target.value)] }))
              }}
            >
              <option value="">Bölüm tipi seçin…</option>
              {sectionTypes.map(([type, label]) => <option key={type} value={type}>{label}</option>)}
            </Select>
          </Field>
        </div>
      </Panel>

      {onSave && (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => onSave(page)}
            disabled={saving}
            className="rounded-sm bg-brand-700 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-60"
          >
            {saving ? 'Kaydediliyor…' : 'Sayfayı Kaydet'}
          </button>
          <AdvancedJson value={page} onSave={onSave} />
        </div>
      )}

      <p className="text-xs text-plum-700/70">
        Bu sayfada {page.sections?.length || 0} bölüm tanımlı. Değişiklikler kaydedildiğinde site anında güncellenir.
      </p>
    </div>
  )
}
