import { useState } from 'react'
import {
  AdvancedJson,
  Field,
  ImageField,
  Input,
  Panel,
  Repeatable,
  Select,
  Textarea,
  Toggle,
} from './ui/Form'
import { mediaUrl } from '../lib/api'

export default function SiteSettingsForm({ value, onSave, saving }) {
  const [site, setSite] = useState(() => structuredClone(value))
  const contact = site.contact || {}
  const footer = site.footer || {}
  const seo = site.seo || {}
  const slider = {
    enabled: false,
    interval: 6500,
    items: [],
    ...(site.slider || {}),
  }

  const patchContact = (changes) => setSite((current) => ({ ...current, contact: { ...current.contact, ...changes } }))
  const patchFooter = (changes) => setSite((current) => ({ ...current, footer: { ...current.footer, ...changes } }))
  const patchSeo = (changes) => setSite((current) => ({ ...current, seo: { ...current.seo, ...changes } }))
  const patchSlider = (changes) => setSite((current) => ({
    ...current,
    slider: { ...slider, ...current.slider, ...changes },
  }))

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
            <img src={mediaUrl(site.logo)} alt="Logo önizleme" className="h-14 w-14 rounded-full object-cover" />
            <span className="text-xs text-plum-700">Logo önizlemesi</span>
          </div>
        )}
      </Panel>

      <Panel
        title="Ana Sayfa Slider"
        hint="Ana sayfadaki kampanya görselleri buradan yönetilir. Video artık tüm sitenin arkasında soluk bir katman olarak oynar."
        description="Slider kapalıysa mevcut statik tanıtım alanı gösterilir. Slayt başlıklarını ve metinlerini görseldeki yazılarla aynı tutun."
      >
        <Toggle
          checked={Boolean(slider.enabled)}
          onChange={(enabled) => patchSlider({ enabled })}
          label="Slider'ı etkinleştir"
          hint="Ana sayfada slide alanını gösterir. Kapatırsanız eski tanıtım alanı geri gelir."
        />
        <Field label="Geçiş süresi (ms)" hint="Slaytların otomatik değişme aralığı; en az 2500 ms.">
          <Input
            type="number"
            min="2500"
            step="500"
            value={slider.interval || 6500}
            onChange={(e) => patchSlider({ interval: Number(e.target.value) })}
          />
        </Field>
        <Repeatable
          label="Slaytlar"
          hint="Her slaytın metni, butonu ve isteğe bağlı görseli. Sıralama numarası küçük olan önce görünür."
          value={slider.items || []}
          onChange={(items) => patchSlider({ items })}
          create={() => ({
            src: '', alt: '', kicker: '', title: '', text: '',
            ctaLabel: '', ctaHref: '/', art: 'art-1',
            order: (slider.items?.length || 0) + 1, active: true,
          })}
          addLabel="Slayt ekle"
        >
          {(item, patch) => (
            <>
              <Field label="Üst etiket" hint="Küçük kicker metni; örn. MUSTAFAPAŞA 1.">
                <Input value={item.kicker || ''} onChange={(e) => patch({ kicker: e.target.value })} />
              </Field>
              <Field label="Başlık" hint="*yıldız* içine alınan kelimeler italik vurgu olur; \n ile satır kırılır.">
                <Textarea rows={3} value={item.title || ''} onChange={(e) => patch({ title: e.target.value })} />
              </Field>
              <Field label="Açıklama" hint="Başlığın altındaki kısa tanıtım metni.">
                <Textarea rows={3} value={item.text || ''} onChange={(e) => patch({ text: e.target.value })} />
              </Field>
              <Field label="Buton metni" hint="Boş bırakılırsa buton gösterilmez.">
                <Input value={item.ctaLabel || ''} onChange={(e) => patch({ ctaLabel: e.target.value })} />
              </Field>
              <Field label="Buton bağlantısı" hint="Site içi yol veya https:, mailto:, tel: bağlantısı.">
                <Input value={item.ctaHref || ''} onChange={(e) => patch({ ctaHref: e.target.value })} />
              </Field>
              <ImageField
                label="Slayt görseli"
                hint="Kampanya görseli. Medya paneline yükleyebilir veya listeden seçebilirsiniz; metinler görseldeki yazılarla eşleşmelidir."
                value={item.src || ''}
                onChange={(src) => patch({ src })}
              />
              <Field label="Görsel açıklaması" hint="Erişilebilirlik için kısa açıklama.">
                <Input value={item.alt || ''} onChange={(e) => patch({ alt: e.target.value })} />
              </Field>
              <Field label="Yer tutucu deseni" hint="Görsel yokken kullanılacak soyut desen.">
                <Select value={item.art || 'art-1'} onChange={(e) => patch({ art: e.target.value })}>
                  <option value="art-1">Desen 1</option>
                  <option value="art-2">Desen 2</option>
                  <option value="art-3">Desen 3</option>
                </Select>
              </Field>
              <Field label="Sıra" hint="Küçük numara önce görünür.">
                <Input type="number" value={item.order || 0} onChange={(e) => patch({ order: Number(e.target.value) })} />
              </Field>
              <Toggle
                checked={item.active !== false}
                onChange={(active) => patch({ active })}
                label="Aktif"
                hint="Pasif slaytlar ziyaretçilere gösterilmez."
              />
            </>
          )}
        </Repeatable>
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
