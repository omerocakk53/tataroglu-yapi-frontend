import { useState } from 'react'
import {
  AdvancedJson,
  Field,
  Input,
  Panel,
  Repeatable,
  Textarea,
} from './ui/Form'

export default function SiteSettingsForm({ value, onSave, saving }) {
  const [site, setSite] = useState(() => structuredClone(value))
  const contact = site.contact || {}
  const footer = site.footer || {}
  const seo = site.seo || {}

  const patchContact = (changes) => setSite((current) => ({ ...current, contact: { ...current.contact, ...changes } }))
  const patchFooter = (changes) => setSite((current) => ({ ...current, footer: { ...current.footer, ...changes } }))
  const patchSeo = (changes) => setSite((current) => ({ ...current, seo: { ...current.seo, ...changes } }))

  return (
    <div className="space-y-6">
      <Panel
        title="Marka"
        hint="Header, footer ve loading ekranında görünen kimlik bilgileri."
        description="Logo dosyası Medya sayfasından yüklenip /uploads/... adresiyle yazılabilir."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Marka adı" hint="Site genelinde görünen firma adı.">
            <Input value={site.brand || ''} onChange={(e) => setSite({ ...site, brand: e.target.value })} />
          </Field>
          <Field label="Logo yolu" hint="Örn. /assets/logo.jpg veya medyadan yüklenen /uploads/...">
            <Input value={site.logo || ''} onChange={(e) => setSite({ ...site, logo: e.target.value })} />
          </Field>
          <Field label="Kısa slogan" hint="Marka alt metni/yardımcı açıklama.">
            <Input value={site.tagline || ''} onChange={(e) => setSite({ ...site, tagline: e.target.value })} />
          </Field>
        </div>
        {site.logo && (
          <div className="flex items-center gap-4 rounded-sm bg-surface p-4">
            <img src={site.logo} alt="Logo önizleme" className="h-14 w-14 rounded-full object-cover" />
            <span className="text-xs text-plum-700">Logo önizlemesi</span>
          </div>
        )}
      </Panel>

      <Panel
        title="İletişim"
        hint="Footer ve iletişim sayfasında kullanılan bilgiler. Boş bırakılanlar gizlenir."
        description="Gerçek bilgiler paylaşıldığında buradan güncelleyin; frontend otomatik yansır."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="E-posta" hint="mailto: bağlantısı için kullanılır.">
            <Input value={contact.email || ''} onChange={(e) => patchContact({ email: e.target.value })} placeholder="info@..." />
          </Field>
          <Field label="Telefon" hint="tel: bağlantısı için kullanılır.">
            <Input value={contact.phone || ''} onChange={(e) => patchContact({ phone: e.target.value })} placeholder="+90 ..." />
          </Field>
          <Field label="WhatsApp" hint="WhatsApp numarası ayrıysa buraya yazın.">
            <Input value={contact.whatsapp || ''} onChange={(e) => patchContact({ whatsapp: e.target.value })} />
          </Field>
          <Field label="Çalışma saatleri" hint="Örn. Pzt–Cum 09:00–18:00">
            <Input value={contact.hours || ''} onChange={(e) => patchContact({ hours: e.target.value })} />
          </Field>
        </div>
        <Field label="Adres" hint="Footer'da konum simgesiyle gösterilir.">
          <Input value={contact.address || ''} onChange={(e) => patchContact({ address: e.target.value })} />
        </Field>
      </Panel>

      <Panel
        title="Menü"
        hint="Header ve mobil menüdeki bağlantılar. Sıra buradaki sırayla aynıdır."
        description="Yeni sayfa eklediğinizde menüye buradan bağlantı ekleyin."
      >
        <Repeatable
          label="Menü bağlantıları"
          hint="Etiket görünen metin, bağlantı site içi yoludur."
          value={site.navigation || []}
          onChange={(navigation) => setSite({ ...site, navigation })}
          create={() => ({ label: '', href: '/' })}
          addLabel="Menü maddesi ekle"
        >
          {(item, patch) => (
            <>
              <Field label="Etiket" hint="Menüde görünen metin.">
                <Input value={item.label || ''} onChange={(e) => patch({ label: e.target.value })} />
              </Field>
              <Field label="Bağlantı" hint="Site içi yol, örn. /projelerimiz">
                <Input value={item.href || ''} onChange={(e) => patch({ href: e.target.value })} />
              </Field>
            </>
          )}
        </Repeatable>
      </Panel>

      <Panel
        title="Footer"
        hint="Alt bilgi alanındaki açıklama, link sütunları ve telif metni."
        description="Sütunlar ve her sütunun linkleri ayrı ayrı eklenir."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Kısa açıklama" hint="Footer'daki tanıtım paragrafı.">
            <Textarea rows={3} value={footer.description || ''} onChange={(e) => patchFooter({ description: e.target.value })} />
          </Field>
          <Field label="Telif metni" hint="Boş bırakılırsa otomatik telif metni üretilir.">
            <Input value={footer.copyright || ''} onChange={(e) => patchFooter({ copyright: e.target.value })} />
          </Field>
        </div>
        <Repeatable
          label="Footer sütunları"
          hint="Örn. Keşfet, Kurumsal gibi link grupları."
          value={footer.columns || []}
          onChange={(columns) => patchFooter({ columns })}
          create={() => ({ title: '', links: [] })}
          addLabel="Sütun ekle"
        >
          {(column, patchColumn) => (
            <>
              <Field label="Sütun başlığı" hint="Örn. Keşfet.">
                <Input value={column.title || ''} onChange={(e) => patchColumn({ title: e.target.value })} />
              </Field>
              <Repeatable
                label="Sütun linkleri"
                hint="Bu sütunda görünecek bağlantılar."
                value={column.links || []}
                onChange={(links) => patchColumn({ links })}
                create={() => ({ label: '', href: '/' })}
                addLabel="Link ekle"
              >
                {(link, patchLink) => (
                  <>
                    <Field label="Etiket" hint="Link metni.">
                      <Input value={link.label || ''} onChange={(e) => patchLink({ label: e.target.value })} />
                    </Field>
                    <Field label="Bağlantı" hint="Site içi yol.">
                      <Input value={link.href || ''} onChange={(e) => patchLink({ href: e.target.value })} />
                    </Field>
                  </>
                )}
              </Repeatable>
            </>
          )}
        </Repeatable>
      </Panel>

      <Panel
        title="SEO varsayılanları"
        hint="Meta etiketleri için varsayılan başlık ve açıklama."
        description="Sayfaların kendi SEO alanları varsa onlar önceliklidir."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Varsayılan SEO başlığı" hint="Site genel başlığı.">
            <Input value={seo.title || ''} onChange={(e) => patchSeo({ title: e.target.value })} />
          </Field>
          <Field label="Varsayılan SEO açıklama" hint="Site genel açıklaması.">
            <Textarea rows={2} value={seo.description || ''} onChange={(e) => patchSeo({ description: e.target.value })} />
          </Field>
        </div>
      </Panel>

      <div className="space-y-4">
        <button
          type="button"
          onClick={() => onSave(site)}
          disabled={saving}
          className="rounded-sm bg-brand-700 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-60"
        >
          {saving ? 'Kaydediliyor…' : 'Ayarları Kaydet'}
        </button>
        <AdvancedJson value={site} onSave={onSave} />
      </div>
    </div>
  )
}
