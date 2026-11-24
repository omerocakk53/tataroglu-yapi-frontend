import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ClipboardList,
  House,
  KeyRound,
  Mail,
  MapPin,
  Menu,
  RefreshCcw,
  Ruler,
  X,
} from 'lucide-react'

const services = [
  {
    icon: House,
    title: 'Konut & Villa İnşaatı',
    text: 'Yaşam alanlarını estetik, fonksiyon ve kaliteyle bir araya getiriyoruz.',
  },
  {
    icon: RefreshCcw,
    title: 'Kentsel Dönüşüm',
    text: 'Mevcut yapıları güvenli ve çağdaş çözümlerle yeniden hayata geçiriyoruz.',
  },
  {
    icon: KeyRound,
    title: 'Anahtar Teslim',
    text: 'Projeden teslime kadar tek muhatap, şeffaf süreç, net teslim tarihi.',
  },
  {
    icon: Building2,
    title: 'Ticari & Endüstriyel',
    text: 'Ofis, üretim ve yatırım yapılarında ihtiyaca özel çözümler üretiyoruz.',
  },
  {
    icon: ClipboardList,
    title: 'Proje Yönetimi',
    text: 'Şantiye şefliği, koordinasyon ve hakediş süreçlerini disiplinle yönetiyoruz.',
  },
  {
    icon: Ruler,
    title: 'Yenileme & Restorasyon',
    text: 'Mevcut değeri koruyarak yapılara yeni bir işlev ve uzun ömür kazandırıyoruz.',
  },
]

const steps = [
  ['01', 'Keşif', 'İhtiyaç ve saha değerlendirmesi'],
  ['02', 'Proje', 'Mimari ve mühendislik çözümleri'],
  ['03', 'Onay', 'İzin, sözleşme ve planlama'],
  ['04', 'İnşaat', 'Kontrollü ve güvenli üretim'],
  ['05', 'Teslim', 'Anahtar teslim, eksiksiz teslimat'],
]

const categories = [
  { no: '01 / YAŞAM', title: 'Konut', text: 'Evler, villalar ve seçkin yaşam alanları.', art: 'art-1' },
  { no: '02 / İŞ', title: 'Ticari', text: 'Ofis, mağaza ve yatırım değeri yüksek yapılar.', art: 'art-2' },
  { no: '03 / GELECEK', title: 'Dönüşüm', text: 'Kentsel dönüşüm ve yenileme projeleri.', art: 'art-3' },
]

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}

function ScrollProgress() {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setWidth(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return <div className="scroll-progress" style={{ width: `${width}%` }} />
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  useReveal()

  const nav = [
    ['Projelerimiz', '#projelerimiz'],
    ['Hizmetlerimiz', '#hizmetlerimiz'],
    ['Sürecimiz', '#surecimiz'],
    ['Hakkımızda', '#hakkimizda'],
    ['İletişim', '#iletisim'],
  ]

  return (
    <div className="min-h-screen bg-surface">
      <div className="noise" />
      <ScrollProgress />

      <header className="sticky top-0 z-40 border-b border-line/70 bg-surface/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-5 px-5 py-4 lg:px-10">
          <a href="#ust" className="flex items-center gap-3">
            <img className="h-11 w-11 rounded-full object-cover" src="/assets/logo.jpg" alt="Tataroğlu Yapı" />
            <span className="font-display text-sm font-extrabold tracking-tight text-plum-900 sm:text-base">
              TATAROĞLU <span className="text-brand-700">YAPI</span>
            </span>
          </a>

          <nav className="ml-auto hidden items-center gap-7 lg:flex">
            {nav.map(([label, href]) => (
              <a key={label} href={href} className="text-sm font-medium text-plum-700 hover:text-brand-700">
                {label}
              </a>
            ))}
          </nav>

          <a
            href="#iletisim"
            className="ml-auto hidden rounded-sm border border-brand-700 px-5 py-2.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-700 hover:text-white lg:ml-0 lg:inline-flex"
          >
            Teklif Al <ArrowUpRight className="ml-1 inline h-4 w-4" />
          </a>

          <button
            className="ml-auto rounded-sm border border-line p-2 lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menü"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-line bg-white px-5 py-4 lg:hidden">
            {nav.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-line/60 py-3 font-display font-semibold text-plum-900"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main id="ust">
        {/* HERO */}
        <section className="blueprint relative overflow-hidden bg-plum-900 text-white">
          <div className="blueprint-ring left-[-8rem] top-[-8rem] h-[28rem] w-[28rem]" />
          <div className="blueprint-ring bottom-[-12rem] right-[-6rem] h-[34rem] w-[34rem]" />
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-12 lg:px-10 lg:py-36">
            <div className="relative z-10 lg:col-span-7">
              <p className="section-kicker on-dark mb-6">TATAROĞLU YAPI · TEMELDEN TESLİME</p>
              <h1 className="section-title text-5xl sm:text-6xl lg:text-7xl">
                Güçlü temeller,<br />
                <em className="italic-accent">kalıcı</em> değer.
              </h1>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-brand-100 sm:text-lg">
                Konuttan ticari yapılara, kentsel dönüşümden anahtar teslim projelere kadar; tek ekip, tek muhatap, şeffaf süreç.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a href="#projelerimiz" className="inline-flex items-center gap-2 rounded-sm bg-brand-700 px-6 py-3.5 font-semibold transition hover:bg-brand-300 hover:text-plum-900">
                  Projelerimizi Keşfet <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href="#iletisim" className="font-display text-sm font-semibold text-brand-100 underline decoration-brand-300 underline-offset-8 hover:text-white">
                  Teklif alın
                </a>
              </div>
            </div>

            <div className="relative hidden lg:col-span-5 lg:block">
              <div className="blueprint-ring left-10 top-10 h-72 w-72" />
              <div className="blueprint-ring left-24 top-24 h-56 w-56" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[13rem] font-extrabold leading-none tracking-tighter text-white/5">
                TY
              </div>
              <div className="absolute bottom-0 right-0 border-l border-t border-brand-300/40 px-6 py-5 font-display text-xs tracking-[0.25em] text-brand-300">
                İNŞAAT / 2026
              </div>
            </div>
          </div>

          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 pb-8 text-xs tracking-[0.3em] text-brand-100/70 lg:px-10">
            <span>01 / 05</span>
            <span>SCROLL <span className="ml-2 inline-block h-px w-12 bg-brand-300 align-middle" /></span>
          </div>
        </section>

        {/* 01 PROJELERİMİZ */}
        <section id="projelerimiz" className="mx-auto max-w-7xl px-5 py-24 lg:px-10 lg:py-32">
          <div className="reveal grid gap-8 border-b border-line pb-12 lg:grid-cols-3">
            <p className="section-kicker">01 / PROJELERİMİZ</p>
            <h2 className="section-title col-span-2 text-4xl text-plum-900 sm:text-5xl lg:text-6xl">
              İnşa ettiğimiz <em className="italic-accent text-brand-700">değerler.</em>
            </h2>
            <p className="max-w-xl text-plum-700 lg:col-start-2">
              Her proje, doğru planlama ve disiplinli uygulamanın sonucudur. Çalışma alanlarımızı keşfedin.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {categories.map((item) => (
              <a key={item.title} href="#iletisim" className="reveal group relative min-h-80 overflow-hidden rounded-sm border border-line bg-white">
                <div className={`absolute inset-0 ${item.art} transition duration-700 group-hover:scale-105`} />
                <div className="absolute inset-0 bg-gradient-to-t from-plum-900 via-plum-900/30 to-transparent" />
                <div className="relative flex h-full flex-col justify-between p-7">
                  <span className="font-display text-xs tracking-[0.25em] text-brand-100">{item.no}</span>
                  <div>
                    <h3 className="font-display text-3xl font-extrabold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm text-brand-100">{item.text}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
                      Detaylı Bilgi <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 02 HİZMETLERİMİZ */}
        <section id="hizmetlerimiz" className="border-y border-line bg-white py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <div className="reveal grid gap-8 lg:grid-cols-2 lg:items-end">
              <div>
                <p className="section-kicker">02 / HİZMETLERİMİZ</p>
                <h2 className="section-title mt-5 text-4xl text-plum-900 sm:text-5xl lg:text-6xl">
                  Neler <em className="italic-accent text-brand-700">yapıyoruz?</em>
                </h2>
              </div>
              <p className="max-w-lg text-plum-700">
                Tek bir çatı altında planlama, mühendislik, şantiye yönetimi ve teslim. İhtiyacınıza uygun hizmeti birlikte belirleyelim.
              </p>
            </div>

            <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {services.map(({ icon: Icon, title, text }, index) => (
                <div key={title} className="reveal group bg-white p-8 transition hover:bg-brand-50">
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-brand-700" strokeWidth={1.5} />
                    <span className="font-display text-xs tracking-[0.2em] text-line">0{index + 1}</span>
                  </div>
                  <h3 className="mt-8 font-display text-xl font-bold text-plum-900">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-plum-700">{text}</p>
                  <ArrowUpRight className="mt-6 h-4 w-4 text-brand-300 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03 SÜRECİMİZ */}
        <section id="surecimiz" className="mx-auto max-w-7xl px-5 py-24 lg:px-10 lg:py-32">
          <div className="reveal rounded-sm bg-plum-900 p-8 text-white lg:p-14">
            <div className="grid gap-10 lg:grid-cols-4">
              <div>
                <p className="section-kicker on-dark">03 / SÜRECİMİZ</p>
                <h2 className="section-title mt-5 text-3xl sm:text-4xl">
                  Fikirden <em className="italic-accent">teslime.</em>
                </h2>
                <p className="mt-5 max-w-xs text-sm text-brand-100">Beş adımda, her aşamada sizinle.</p>
              </div>
              <div className="grid gap-px bg-brand-300/20 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-3">
                {steps.map(([no, title, text]) => (
                  <div key={no} className="bg-plum-900 p-6">
                    <span className="font-display text-xs tracking-[0.25em] text-brand-300">{no}</span>
                    <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-brand-100">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04 İKİ KİTLE */}
        <section id="hakkimizda" className="border-t border-line bg-surface py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <p className="section-kicker reveal">04 / KİMLER İÇİN ÇALIŞIYORUZ?</p>
            <h2 className="section-title reveal mt-5 max-w-3xl text-4xl text-plum-900 sm:text-5xl">
              İki farklı ihtiyaç, <em className="italic-accent text-brand-700">tek ekip.</em>
            </h2>

            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              <div className="reveal rounded-sm border border-line bg-white p-9">
                <span className="font-display text-xs tracking-[0.25em] text-brand-700">BİREYSEL</span>
                <h3 className="mt-6 font-display text-3xl font-extrabold text-plum-900">Yaşam alanınız</h3>
                <p className="mt-4 text-plum-700">
                  Konut ve villa projelerinde planlamadan teslime kadar tüm süreci sizin adınıza yönetiyoruz.
                </p>
                <a href="#iletisim" className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-700">
                  Konut projeleri <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="reveal rounded-sm border border-line bg-white p-9">
                <span className="font-display text-xs tracking-[0.25em] text-brand-700">KURUMSAL</span>
                <h3 className="mt-6 font-display text-3xl font-extrabold text-plum-900">Yatırımınız</h3>
                <p className="mt-4 text-plum-700">
                  Ticari ve endüstriyel yapılarda güvenli, zamanında ve bütçeye uygun çözümler üretiyoruz.
                </p>
                <a href="#iletisim" className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-700">
                  Taahhüt hizmetleri <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="iletisim" className="bg-brand-800 py-24 text-white lg:py-32">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 lg:flex-row lg:items-end lg:justify-between lg:px-10">
            <div className="reveal">
              <p className="section-kicker on-dark">BİZE ULAŞIN</p>
              <h2 className="section-title mt-5 max-w-2xl text-4xl sm:text-5xl lg:text-6xl">
                Bir sonraki projeniz <em className="italic-accent">burada başlasın.</em>
              </h2>
            </div>
            <a href="mailto:info@tataroglu.com" className="reveal inline-flex shrink-0 items-center gap-2 rounded-sm bg-white px-7 py-4 font-semibold text-brand-800 transition hover:bg-brand-300">
              Şimdi iletişime geçin <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-plum-900 py-14 text-brand-100">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-4 lg:px-10">
          <div>
            <div className="flex items-center gap-3">
              <img className="h-10 w-10 rounded-full object-cover" src="/assets/logo.jpg" alt="Tataroğlu Yapı" />
              <span className="font-display font-extrabold text-white">TATAROĞLU YAPI</span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              Güçlü temeller, kalıcı değer. Konut, ticari ve kentsel dönüşüm projelerinde güvenilir çözüm ortağınız.
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm font-bold text-white">Keşfet</h4>
            <div className="mt-5 flex flex-col gap-3 text-sm">
              <a className="hover:text-white" href="#projelerimiz">Projelerimiz</a>
              <a className="hover:text-white" href="#hizmetlerimiz">Hizmetlerimiz</a>
              <a className="hover:text-white" href="#surecimiz">Sürecimiz</a>
            </div>
          </div>
          <div>
            <h4 className="font-display text-sm font-bold text-white">İletişim</h4>
            <div className="mt-5 flex flex-col gap-3 text-sm">
              <span className="inline-flex items-center gap-2"><Mail className="h-4 w-4" /> info@tataroglu.com</span>
              <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" /> Türkiye</span>
            </div>
          </div>
          <div>
            <h4 className="font-display text-sm font-bold text-white">Yasal</h4>
            <div className="mt-5 flex flex-col gap-3 text-sm">
              <a className="hover:text-white" href="#iletisim">KVKK Aydınlatma Metni</a>
              <a className="hover:text-white" href="#iletisim">Çerez Politikası</a>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 px-5 pt-6 text-xs lg:px-10">
          © 2026 Tataroğlu Yapı. Tüm hakları saklıdır.
        </div>
      </footer>
    </div>
  )
}
