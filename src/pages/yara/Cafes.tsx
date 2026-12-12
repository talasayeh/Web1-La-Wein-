import { useState } from 'react'
import { Link } from 'react-router-dom'

/* ---------- Data ---------- */

interface Cafe {
  id: string
  name: string
  rating: number
  reviews: number
  description: string
  image: string
}

const CAFES: Cafe[] = [
  {
    id: 'al-basha',
    name: 'Al-Basha Courtyard & Café',
    rating: 4.9,
    reviews: 128,
    description:
      'Tucked away behind an ancient arched alleyway near Bab Al-Saha, Al-Basha is a restored 18th-century courtyard featuring traditional cross vaults, fragrant citrus trees, and the gentlest fountain sound. Ideal for slow afternoon coffee, quiet conversations, or savoring fresh mint tea.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBk2P_7eVWuNj7Q764RHLr-AWJf9vYz-yOFkh9pXUWzICtwFRlF8y9_wR7CwE3JBfGQx4x3FG5Y8R1olq-C_e1N0PDnyWgIi8EzGW-E7TJ9b7Cu0SJBvDm-zzLV2uHaMGAGTwsqupkjLvBWKB8Tzuj4ap6lVywCNxwttB1NbBOYRZlTsvYSGoonlHhz2sw0n8nvtXG75NicAUHm3T-9hGnXUF0yNaYSChTQnQzIGuw',
  },
  {
    id: 'saha-view-terrace',
    name: 'Bab Al-Saha Rooftop Terrace',
    rating: 4.7,
    reviews: 74,
    description:
      'Rooftop refuge looking straight over the iconic Bab Al-Saha clock tower. Unrivaled panoramic views for sunset.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAumIUqptcJJm4gl8FxnIru7KMqLZQtrQrXu7g6MmgQzNOhUHZ6mWQwsRdZ7HTNdB7TqoyC7XShC7_EVEPwj-QTO1oandnr_JFkH_WrTxeEH2DkcprX6bjUTAu3gseranwWII8u2H1Q07nm30SoPr1jIbVlhyfUSazQefu62wyOp0ruRMpd696BWikzhIFd32yXDoc5mViNrbSyS9u7oSXA-IWy5TvUQuoyHKODsoc',
  },
  {
    id: 'diwan-al-yasmeen',
    name: 'Diwan Al-Yasmeen',
    rating: 4.8,
    reviews: 96,
    description:
      'Restored private residence courtyard draped in scented jasmine vines, famous for sage tea and cardamom coffee.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBu2jNmo55EK9dcu9HfJhbFaiDqWhyophvh6sAo1827pijUiegK93jNbdknGI8riv8G6rl0PST61CnZq1K3DInUeIdKekhNaFGbOWwNaRpue82lVG9-y3-csXqVzMmVQ_r-WGTBGZcc5rBVablBQ83YSB6n06fC6606NxV921jFAX0RK2RRMiuFC159gI_sSN8zev6xA3G8HAvawi2mAoXFwRq_mavbAKseX38tmRE',
  },
  {
    id: 'qahweh-al-manara',
    name: 'Qahweh Al-Manara',
    rating: 4.7,
    reviews: 184,
    description:
      'A busy street café where regulars drink strong Arabic coffee and watch the square wake up.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdeYEXnZGWjPK_aZo1vItLRGvZWcptvimgsZiN2FhM5mMFp7Twk-eixOutTwj6uBvgiSuLchnLzzSryM440Vx7EjkcgBO5IAJJc6pJUOOBM9KArw1fJn777VzJW0pA0umHxFENStClVrp2xq_ksE-M0a_wUz_pfK4jiYX73VCLEg4sKLlifTpjiwS8kt0W2VS1Jvpa9EMm50-RJAYv2q9fk3JzRnWpRLQea3o2plg',
  },
  {
    id: 'khan-al-wakale',
    name: 'Khan Al-Wakale Café Lounge',
    rating: 4.8,
    reviews: 88,
    description:
      'Stone arches and a quiet inner yard inside an old trading khan. A calm place to read, work, or talk.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDybjGm6oX2tuBgHtG2oyP9g-BdwRsGlPhn48IRZWGT4i6JdiZKRat-3Zc3wEPK7bcy1PROI2BUtGKZ1jKH3wfCh0e9O5oh0Jhrk6kM6wCHkVk2iPNRFZcCkz-x6-FNLGB1fr_iVb04J2u5XXeSceQgRonB99kySrxYKELhCUdO9wZBdrDh5pqcdWSyN9ageDSMNckPwHEHTH0E94U1ALAG_01Y28lcPsjAXXBWAj4',
  },
  {
    id: 'haret-al-habaleh',
    name: 'Haret Al-Habaleh Tea House',
    rating: 4.9,
    reviews: 67,
    description:
      'A small tea house on a quiet lane, known for sage tea, warm bread and evening conversations.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0Gzauuh3fhyNp8Za1lPH79t-U5Lk0koFFTN3ax3rkqYyb_yzxHXVZtserSOUvDCC39TYnUjFR35015YdBZZiHwARxggIaa4vViReSvspH7Z6alBv1D5slxSi09pduPeG076zytTFaPlpJrTl-DIPZFSj6NMtbFPoQHyudDsjh9Hv6R5Q0B1HB0WA7K10oH_zq-BhFswC3CYVCZhKu0neZO1zgmh1wK7sjh2JDeLs',
  },
]

const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8wZsG--E_Yx3G_vtU6fvEOQrX9Pa_xteZPHIKasFMh2-HlJU0AR8fp6WjumHrmXgikox2Qvl3mCEL9fG8XBzCifZTP4E8Crbq7DbmaS_mmh9hID5sYH4kDLMVB7RoFNHoAoyN2JOR_UVxLbE7eEaeriPXhD2w10iukoPkB-24ZIHAzjU2gZoaF7xmsPvvb7J5_oVyxCAo6EQXmJqFKgZnczbz-Rqqn9WB8meFRfE'

const TABS = [
  { label: 'All', to: '/explore' },
  { label: 'Cafés', to: '/cafes' },
  { label: 'Restaurants', to: '/restaurants' },
  { label: 'Historical sites', to: '/historical-sites' },
  { label: 'Nature spots', to: '/nature-spots' },
  { label: 'Study areas', to: '/study-areas' },
]

const ring =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6a2c5f]'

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

 function Cafes() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#fff6f9] via-[#fdeaf1] to-[#fbdce9] pb-16 pt-6 text-[#3b2a36]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero */}
        <section className="grid items-center gap-8 rounded-[2rem] bg-gradient-to-r from-[#f9d3e3] to-[#fde9f1] p-6 md:p-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-[#5b2150] md:text-5xl">Cafés</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed">
              Cozy corners for coffee, tea and a good chat. Find quiet courtyards with fountains or
              lively street terraces overlooking the bustling alleys of Jabal An-Nar.
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
            <PlaceImage src={HERO_IMAGE} alt="Cardamom coffee brewed on glowing embers" className="h-full w-full" />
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

        {/* Cards */}
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAFES.map((c) => (
            <li key={c.id}>
              <article className="h-full rounded-3xl bg-white p-3 shadow-sm">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <PlaceImage src={c.image} alt={c.name} className="h-full w-full" />
                </div>
                <div className="px-2 pb-2 pt-4">
                  <h2 className="font-semibold text-[#5b2150]">{c.name}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#6b5563]">{c.description}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
export default Cafes;