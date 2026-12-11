import { useState } from 'react'
import { Link } from 'react-router-dom'

/* ---------- Data (same places as in PlaceDetails) ---------- */

type CafeTag = 'courtyard' | 'rooftop' | 'specialty' | 'quiet'

interface Place {
  id: string
  name: string
  nameAr?: string
  category: string
  rating: number
  reviews: number
  area: string
  description: string
  hours: string // format: "8:00 AM – 11:00 PM" (the Cafes page reads the closing time after the dash)
  hoursNote?: string
  priceTier: 1 | 2 | 3
  priceMin: number
  priceMax: number
  bestTime?: string
  amenities: string[]
  tags: CafeTag[]
  image: string // image link, or a file inside public/places/
  imageLabel?: string
  imageCredit?: string
  liveEvent?: string
  nearby?: string
  landmark?: string
  lat: number
  lng: number
}

const PRICE_LABELS = ['Budget', 'Moderate', 'Upscale'] as const

// Sample data: replace the image links, reviews and coordinates with the real ones.
const PLACES: Place[] = [
  {
    id: 'al-basha',
    name: 'Al-Basha Courtyard & Café',
    nameAr: 'حوش ومقهى الباشا المعماري القديم',
    category: 'Café & Heritage',
    rating: 4.9,
    reviews: 128,
    area: 'Old City, Nablus',
    description:
      'Tucked away behind an ancient arched alleyway near Bab Al-Saha, Al-Basha is a restored 18th-century courtyard featuring traditional cross vaults, fragrant citrus trees, and the gentlest fountain sound. Ideal for slow afternoon coffee, quiet conversations, or savoring fresh mint tea.',
    hours: '8:00 AM – 11:00 PM',
    hoursNote: 'Open daily, weekends included',
    priceTier: 2,
    priceMin: 20,
    priceMax: 45,
    bestTime:'Late afternoon for golden hour light across the stone courtyard and live oud music on Thursdays starting at 7:00 PM.',
    amenities: ['Free Wi-Fi', 'Outdoor Seating', 'Quiet Zone', 'Cash & Cards', 'Specialty Roasts'],
    tags: ['courtyard', 'quiet'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBk2P_7eVWuNj7Q764RHLr-AWJf9vYz-yOFkh9pXUWzICtwFRlF8y9_wR7CwE3JBfGQx4x3FG5Y8R1olq-C_e1N0PDnyWgIi8EzGW-E7TJ9b7Cu0SJBvDm-zzLV2uHaMGAGTwsqupkjLvBWKB8Tzuj4ap6lVywCNxwttB1NbBOYRZlTsvYSGoonlHhz2sw0n8nvtXG75NicAUHm3T-9hGnXUF0yNaYSChTQnQzIGuw',
    imageLabel: 'Restored Courtyard',
    imageCredit: 'Photo by Nablus Heritage Trust',
    liveEvent: 'Live Oud on Thursdays',
    nearby: 'Steps away from Khan Al-Tujjar & Al-Shifa Bathhouse',
    landmark: '120m from Clock Tower (Manara)',
    lat: 32.2222,
    lng: 35.2613,
  },
  {
    id: 'diwan-al-yasmeen',
    name: 'Diwan Al-Yasmeen',
    category: 'Heritage Tea Room',
    rating: 4.8,
    reviews: 96,
    area: 'Old City, Nablus',
    description:
      'Restored private residence courtyard draped in scented jasmine vines, famous for sage tea and cardamom coffee.',
    hours: '9:00 AM – 10:00 PM',
    priceTier: 1,
    priceMin: 15,
    priceMax: 30,
    amenities: ['Outdoor Seating', 'Quiet Zone', 'Cash Only'],
    tags: ['courtyard', 'quiet'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBu2jNmo55EK9dcu9HfJhbFaiDqWhyophvh6sAo1827pijUiegK93jNbdknGI8riv8G6rl0PST61CnZq1K3DInUeIdKekhNaFGbOWwNaRpue82lVG9-y3-csXqVzMmVQ_r-WGTBGZcc5rBVablBQ83YSB6n06fC6606NxV921jFAX0RK2RRMiuFC159gI_sSN8zev6xA3G8HAvawi2mAoXFwRq_mavbAKseX38tmRE',
    lat: 32.2219,
    lng: 35.2608,
  },
  {
    id: 'al-aqsa-knafeh',
    name: 'Al-Aqsa Knafeh Salon',
    category: 'Artisan Sweets & Café',
    rating: 5.0,
    reviews: 212,
    area: 'An-Nasr Street, Old City',
    description:
      'The legendary landmark serving bubbling hot cheese knafeh alongside Turkish coffee right on the An-Nasr street.',
    hours: '7:30 AM – Midnight',
    priceTier: 2,
    priceMin: 15,
    priceMax: 35,
    amenities: ['Takeaway', 'Cash & Cards', 'Family Friendly'],
    tags: ['specialty'],
    image: '/places/al-aqsa-knafeh.jpg',
    lat: 32.2217,
    lng: 35.2618,
  },
    {
    id: 'saha-view-terrace',
    name: 'Bab Al-Saha Rooftop Terrace',
    category: 'Panoramic Terrace',
    rating: 4.7,
    reviews: 74,
    area: 'Bab Al-Saha, Old City',
    description:
      'Rooftop refuge looking straight over the iconic Bab Al-Saha clock tower. Unrivaled panoramic views for sunset.',
    hours: '10:00 AM – 11:30 PM',
    priceTier: 2,
    priceMin: 25,
    priceMax: 50,
    amenities: ['Rooftop Seating', 'Free Wi-Fi', 'Cash & Cards'],
    tags: ['rooftop'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAumIUqptcJJm4gl8FxnIru7KMqLZQtrQrXu7g6MmgQzNOhUHZ6mWQwsRdZ7HTNdB7TqoyC7XShC7_EVEPwj-QTO1oandnr_JFkH_WrTxeEH2DkcprX6bjUTAu3gseranwWII8u2H1Q07nm30SoPr1jIbVlhyfUSazQefu62wyOp0ruRMpd696BWikzhIFd32yXDoc5mViNrbSyS9u7oSXA-IWy5TvUQuoyHKODsoc',
    lat: 32.2224,
    lng: 35.2606,
  },
  {
    id: 'qahweh-al-manara',
    name: 'Qahweh Al-Manara',
    category: 'Street Café',
    rating: 4.7,
    reviews: 184,
    area: 'Clock Tower Square',
    description:
      'A busy street café where regulars drink strong Arabic coffee and watch the square wake up.',
    hours: '6:30 AM – 10:00 PM',
    priceTier: 1,
    priceMin: 8,
    priceMax: 20,
    amenities: ['Takeaway', 'Cash Only', 'Outdoor Seating'],
    tags: ['specialty'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdeYEXnZGWjPK_aZo1vItLRGvZWcptvimgsZiN2FhM5mMFp7Twk-eixOutTwj6uBvgiSuLchnLzzSryM440Vx7EjkcgBO5IAJJc6pJUOOBM9KArw1fJn777VzJW0pA0umHxFENStClVrp2xq_ksE-M0a_wUz_pfK4jiYX73VCLEg4sKLlifTpjiwS8kt0W2VS1Jvpa9EMm50-RJAYv2q9fk3JzRnWpRLQea3o2plg',
    lat: 32.2221,
    lng: 35.2599,
  },
  {
    id: 'khan-al-wakale',
    name: 'Khan Al-Wakale Café Lounge',
    category: 'Caravanserai Lounge',
    rating: 4.8,
    reviews: 88,
    area: 'Khan Al-Wakale, Old City',
    description:
      'Stone arches and a quiet inner yard inside an old trading khan. A calm place to read, work, or talk.',
    hours: '10:00 AM – 11:00 PM',
    priceTier: 2,
    priceMin: 20,
    priceMax: 40,
    amenities: ['Free Wi-Fi', 'Quiet Zone', 'Cash & Cards'],
    tags: ['courtyard', 'quiet'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDybjGm6oX2tuBgHtG2oyP9g-BdwRsGlPhn48IRZWGT4i6JdiZKRat-3Zc3wEPK7bcy1PROI2BUtGKZ1jKH3wfCh0e9O5oh0Jhrk6kM6wCHkVk2iPNRFZcCkz-x6-FNLGB1fr_iVb04J2u5XXeSceQgRonB99kySrxYKELhCUdO9wZBdrDh5pqcdWSyN9ageDSMNckPwHEHTH0E94U1ALAG_01Y28lcPsjAXXBWAj4',
    lat: 32.2214,
    lng: 35.2611,
  },
  {
    id: 'haret-al-habaleh',
    name: 'Haret Al-Habaleh Tea House',
    category: 'Tea House',
    rating: 4.9,
    reviews: 67,
    area: 'Haret Al-Habaleh, Old City',
    description:
      'A small tea house on a quiet lane, known for sage tea, warm bread and evening conversations.',
    hours: '4:00 PM – 11:00 PM',
    priceTier: 1,
    priceMin: 10,
    priceMax: 25,
    amenities: ['Quiet Zone', 'Cash Only', 'Indoor Seating'],
    tags: ['quiet', 'courtyard'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0Gzauuh3fhyNp8Za1lPH79t-U5Lk0koFFTN3ax3rkqYyb_yzxHXVZtserSOUvDCC39TYnUjFR35015YdBZZiHwARxggIaa4vViReSvspH7Z6alBv1D5slxSi09pduPeG076zytTFaPlpJrTl-DIPZFSj6NMtbFPoQHyudDsjh9Hv6R5Q0B1HB0WA7K10oH_zq-BhFswC3CYVCZhKu0neZO1zgmh1wK7sjh2JDeLs',
    lat: 32.2216,
    lng: 35.2603,
  },
]

/* ---------- Image with fallback ---------- */

interface PlaceImageProps {
  src: string
  alt: string
  className?: string
}

// Shows a pink placeholder with the first letter when the image link is broken
function PlaceImage({ src, alt, className = '' }: PlaceImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-[#ead0dc] to-[#c79bb5] text-6xl font-semibold text-white/80 ${className}`}
      >
        {alt.charAt(0)}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  )
}

/* ---------- Page ---------- */

type Filter = 'all' | CafeTag

const CAFE_IDS = [
  'al-basha',
  'saha-view-terrace',
  'diwan-al-yasmeen',
  'qahweh-al-manara',
  'khan-al-wakale',
  'haret-al-habaleh',
]

const CAFES = CAFE_IDS.map((id) => PLACES.find((p) => p.id === id)).filter(
  (p): p is Place => p !== undefined,
)

const TABS = [
  { label: 'All', to: '/explore' },
  { label: 'Cafés', to: '/cafes' },
  { label: 'Restaurants', to: '/restaurants' },
  { label: 'Historical sites', to: '/historical-sites' },
  { label: 'Nature spots', to: '/nature-spots' },
  { label: 'Study areas', to: '/study-areas' },
]

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All Cafés' },
  { key: 'courtyard', label: 'Courtyards & Fountains' },
  { key: 'rooftop', label: 'Rooftop Views' },
  { key: 'specialty', label: 'Specialty Coffee' },
  { key: 'quiet', label: 'Quiet & Work-friendly' },
]

const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8wZsG--E_Yx3G_vtU6fvEOQrX9Pa_xteZPHIKasFMh2-HlJU0AR8fp6WjumHrmXgikox2Qvl3mCEL9fG8XBzCifZTP4E8Crbq7DbmaS_mmh9hID5sYH4kDLMVB7RoFNHoAoyN2JOR_UVxLbE7eEaeriPXhD2w10iukoPkB-24ZIHAzjU2gZoaF7xmsPvvb7J5_oVyxCAo6EQXmJqFKgZnczbz-Rqqn9WB8meFRfE'
const MAP_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=35.2540%2C32.2180%2C35.2680%2C32.2260&layer=mapnik'
const ring =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6a2c5f]'

const closingTime = (hours: string) => hours.split('–')[1]?.trim()

 function Cafes() {
  const [filter, setFilter] = useState<Filter>('all')
  const visible = filter === 'all' ? CAFES : CAFES.filter((p) => p.tags.includes(filter))
  const courtyardCount = CAFES.filter((p) => p.tags.includes('courtyard')).length

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#fff6f9] via-[#fdeaf1] to-[#fbdce9] pb-16 pt-6 text-[#3b2a36]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero */}
        <section className="grid items-center gap-8 rounded-[2rem] bg-gradient-to-r from-[#f9d3e3] to-[#fde9f1] p-6 md:p-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="inline-flex rounded-full bg-[#d6f0dc] px-3 py-1 text-xs font-medium text-[#1f6b3a]">
              {CAFES.length} curated spots
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#5b2150] md:text-5xl">Cafés</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed">
              Cozy corners for coffee, tea and a good chat. Find quiet courtyards with fountains or
              lively street terraces overlooking the bustling alleys of Jabal An-Nar.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#6b5563]">
              <li>{courtyardCount} courtyard cafés</li>
              <li>Avg. stay 1 - 2 hrs</li>
              <li>Freshly ground cardamom &amp; sage</li>
            </ul>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
            <PlaceImage src={HERO_IMAGE} alt="Cardamom coffee brewed on glowing embers" className="h-full w-full" />
            <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 text-xs text-white backdrop-blur">
              Cardamom coffee brewed on glowing embers
            </span>
          </div>
        </section>

        {/* Category tabs */}
        <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-2">
          {TABS.map((t) => {
            const active = t.to === '/cafes'
            return (
              <Link
                key={t.label}
                to={t.to}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${ring} ${
                  active ? 'bg-[#6a2c5f] text-white' : 'bg-white text-[#5b2150] hover:bg-[#fdf1f5]'
                }`}
              >
                {t.label}
              </Link>
            )
          })}
        </nav>

        {/* Filters */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${ring} ${
                  filter === f.key
                    ? 'bg-[#8a4a7c] text-white'
                    : 'bg-white/70 text-[#5b2150] hover:bg-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <p className="text-xs text-[#6b5563]">Showing {visible.length} handpicked spots</p>
        </div>

        {/* Cards */}
        {visible.length === 0 ? (
          <p className="mt-8 rounded-3xl bg-white p-8 text-center text-[#6b5563]">
            No cafés match this filter yet. Try another one.
          </p>
        ) : (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => {
              const closes = closingTime(p.hours)
              return (
                <li key={p.id}>
                  <Link
                    to={`/place/${p.id}`}
                    className={`group block h-full rounded-3xl bg-white p-3 shadow-sm transition hover:shadow-lg ${ring}`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                      <PlaceImage
                        src={p.image}
                        alt={p.name}
                        className="h-full w-full transition duration-300 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-[#3b2a36]">
                        {p.category}
                      </span>
                    </div>
                    <div className="px-2 pb-2 pt-4">
                      <div className="flex items-start justify-between gap-3">
                        <h2 className="font-semibold text-[#5b2150]">{p.name}</h2>
                        <span className="shrink-0 text-xs font-medium">
                          ★ {p.rating.toFixed(1)} ({p.reviews})
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-sm text-[#6b5563]">{p.description}</p>
                      <div className="mt-3 flex items-center justify-between text-xs text-[#6b5563]">
                        <span>{p.area}</span>
                        <span>{PRICE_LABELS[p.priceTier - 1]}</span>
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-[#f3dfe8] pt-3 text-xs">
                        <span className="text-[#6b5563]">{closes ? `Open until ${closes}` : p.hours}</span>
                        <span className="font-medium text-[#5b2150]">View details →</span>
                      </div>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
        )}

        {/* Route + tradition */}
        <div className="mt-8 grid gap-5 lg:grid-cols-[2fr_1fr]">
          <section aria-labelledby="route" className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-[#8a6a80]">
                  Atmospheric route
                </p>
                <h2 id="route" className="text-xl font-semibold text-[#5b2150]">
                  Old City Coffee Passage
                </h2>
              </div>
              <span className="rounded-full bg-[#fde8f0] px-3 py-1 text-xs font-medium text-[#5b2150]">
                1.2 km walking loop
              </span>
            </div>
            <iframe
              title="Map of the Old City coffee passage"
              src={MAP_URL}
              loading="lazy"
              className="mt-4 h-64 w-full rounded-2xl border-0"
            />
          </section>

          <section
            aria-labelledby="tradition"
            className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#7a3a6e] to-[#4f1d46] p-6 text-white shadow-sm"
          >
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-white/70">The tradition</p>
              <h2 id="tradition" className="mt-2 text-xl font-semibold">
                Qahweh Sada &amp; Miramiyyeh
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                In Nablus, coffee is not just a drink, it is hospitality served as a ritual. Try it
                plain and bitter, or steeped with fresh sage from the mountains.
              </p>
            </div>
            <Link
              to="/about"
              className={`mt-6 self-start rounded-full bg-white px-4 py-2 text-sm font-medium text-[#5b2150] transition hover:bg-[#fdf1f5] ${ring}`}
            >
              Read story
            </Link>
          </section>
        </div>

        {/* Suggest a spot */}
        <section className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white p-5 shadow-sm">
          <div>
            <h2 className="font-semibold text-[#5b2150]">Know a hidden café in Nablus Old City?</h2>
            <p className="mt-1 text-sm text-[#6b5563]">
              Suggest a spot for review and help fellow explorers find undiscovered courtyards and
              terraces.
            </p>
          </div>
          {/* TODO: connect this button to a form or page when the team decides where it goes */}
          <button
            type="button"
            className={`rounded-full bg-[#6a2c5f] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#561f4c] ${ring}`}
          >
            Suggest a spot
          </button>
        </section>
      </div>
    </main>
  )
}
export default Cafes;