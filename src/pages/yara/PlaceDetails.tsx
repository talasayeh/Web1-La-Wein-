import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

/* ---------- Types & sample data (replace with your real data) ---------- */

interface Place {
  id: string
  name: string
  nameAr?: string
  category: string
  rating: number
  reviews: number
  area: string
  description: string
  hours: string
  hoursNote?: string
  priceTier: 1 | 2 | 3
  priceMin: number
  priceMax: number
  bestTime?: string
  amenities: string[]
  image: string // put the files in public/places/
  imageLabel?: string
  imageCredit?: string
  liveEvent?: string
  nearby?: string
  landmark?: string
  lat: number
  lng: number
}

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
    bestTime:
      'Late afternoon for golden hour light across the stone courtyard and live oud music on Thursdays starting at 7:00 PM.',
    amenities: ['Free Wi-Fi', 'Outdoor Seating', 'Quiet Zone', 'Cash & Cards', 'Specialty Roasts'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrOgM7dy7vhMLfZ7FG1xQTFSFoI3-WC-VGGJmCEzQGcjMYqUua9pa5G8W9B26umQ1A0rl3iLEqo_SALbkH90DBRM6lm3ngRHALbxXbYRe6cKwQ5irShrmtblZcGu4d5gg3oafh0Iak0m3p6SBKWE5041DjEqaKxkAstdnQRDgZz-pzAZYfCFKkpZxmtGMnE5rGZ8fYB9MeCh8uVUgZJRy7eJszMbcApaVwF3GEjZU',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8xz7EaT95btp4plYtB9OUZ0Oc_-qd9eQEtPjMz0qdG3ToX3YqY5RVTg-5yIyfiVRMMnHowhf_kBvJi3D9M7G6B6wgo8ot6WWIpPIcKrDQtIbG0OpLiB3fPOKArhqEMHizU351mK21txbi8oJgchdnpIFk-7nGSn0rOUC4cQgkfbknH1ZcvbTSxSG_gK_OkTHh3GXLYQJYx8M_OPEIUgmXIAr_joxtCewS3QZ64QM',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAr6QlcTJiKbQtAK2Pb9BaTMZ8WeKAkc7BFeRqSidk3NcwJkMahpvIB6ZociSadRajcUK9OwP4t9MwYvCusLc4ItOM3svCQ_SmHJtHuxD6rgyOym8sJB33YvSf1XnV2SxexLNXPZm65akPzrLfxnWk89_H6fett3vU6FjSI4aokCHvWhLmThywcsf-DDnMjvpc3wb7ouYsxc8LxgL1T7kAft7KJrLHWJxq8PmDQbow',
    lat: 32.2217,
    lng: 35.2618,
  },
  {
    id: 'saha-view-terrace',
    name: 'Saha View Terrace',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVzRuFJneJm7weh5IpQrMdIOHTX3Vnq2TUURnX3QkEnr0NNHQneNkgdcT3oyljVSVfrfI71kXxLGvlDoHp5vUtbmD13KLk-F7IK-LyJqADQBwipbjswpf6pj9SM8TdToG9Ci_YT38BFtn4s8JariSXgSFTNmE4h3PTnEx1yL8y-kMxp3SoM6Tq_M_u4ClImppW4b_HZXrpW2-L95oFCV9VWR6FW1_ZvgH7DkqjXXg',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0Gzauuh3fhyNp8Za1lPH79t-U5Lk0koFFTN3ax3rkqYyb_yzxHXVZtserSOUvDCC39TYnUjFR35015YdBZZiHwARxggIaa4vViReSvspH7Z6alBv1D5slxSi09pduPeG076zytTFaPlpJrTl-DIPZFSj6NMtbFPoQHyudDsjh9Hv6R5Q0B1HB0WA7K10oH_zq-BhFswC3CYVCZhKu0neZO1zgmh1wK7sjh2JDeLs',
    lat: 32.2216,
    lng: 35.2603,
  },
  {
    id: 'hammam-al-shifa',
    name: 'Hammam Al-Shifa',
    category: 'Historic Bath',
    rating: 4.8,
    reviews: 142,
    area: 'Old City, Nablus',
    description:
      'Timeless thermal bathhouse built in the Ottoman era, still open for visitors who want a slow, warm afternoon.',
    hours: '8:00 AM – 9:00 PM',
    priceTier: 2,
    priceMin: 30,
    priceMax: 60,
    amenities: ['Steam Rooms', 'Cash Only', 'Guided Visits'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGlkF3cjeQSAFqSX-1TD2gytXOMUKEeSSPA9cTJOvXrdAqhVcXpwfiy8VEgCkp07HKAgb9Ur1k066FXIzRb-KLOA2lF2KzIqBs89DNtYj_TkDzMShC3-xZLBzpDfLQH2mgA82ocmZIxb673yJSwXvEVboyRn0ZOv5VMKPG3KZveMYlVELd3PhidPmH4Nzf6Xw_E1HzViM4x0vcsHUSMGyCOoY4fotKt4cFz9GJtWw',
    lat: 32.2218,
    lng: 35.2609,
  },
  {
    id: 'khan-al-tujjar',
    name: 'Khan Al-Tujjar Walk',
    category: 'Heritage Market',
    rating: 4.7,
    reviews: 118,
    area: 'Old City, Nablus',
    description:
      'Covered Mamluk-era merchant passage lined with spice, soap and sweets stalls.',
    hours: '8:00 AM – 7:00 PM',
    priceTier: 1,
    priceMin: 0,
    priceMax: 20,
    amenities: ['Walk-in Visit', 'Cash Only', 'Family Friendly'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOkW5FfnX7x1C6nPwgGBdeUd59QbbUIR3Q2umsldS3t0UokoYCCj_bMMMdQ3KQrN9I7OWsuwtuc37-lFqk4HhgExQstvee9UPMDAA4FjerNYcA79m6wHOGXROpRWzLEKLSc_HuoWZFMUKaemWJsDRFR3V2vamWaBLiU7zXHhQw-t_vSQCnfS3Yt0DhK1Ps_yRL5f-V6s-D3g1fe_jeZ16hwj25Ed5_qbSWaXnK0c8',
    lat: 32.2215,
    lng: 35.2614,
  },
  {
    id: 'mount-gerizim',
    name: 'Mount Gerizim Lookout',
    category: 'Nature & Vista',
    rating: 4.6,
    reviews: 203,
    area: 'Mount Gerizim, Nablus',
    description:
      'High mountain breeze overlooking the whole city and the valley below.',
    hours: 'Open all day',
    priceTier: 1,
    priceMin: 0,
    priceMax: 15,
    amenities: ['Parking', 'Picnic Area', 'Free Entry'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMEzTA-uB6Y2gzU4x0KpSgaueCsRL0bg-4OMirssk5-NhIMMGtdTCNLguwkSb4m0vocutYhWPMMgLhQwS1VqIJYy_v3W1EtDFk_Qm-6QnhqDmROO4NNBH_xo6ePJRuaD6bKJqqQ78MxRECErHCV_-W5eO7VT_Q_utfy6D_FmYCWfVBuBzypLAVKIOpUy6l1DzDp7qy2GS3I4tUqe3LeQ1vDfORQEEAb7Gi-aDTEXI',
    lat: 32.2008,
    lng: 35.2692,
  },
  {
    id: 'khan-al-wakala-library',
    name: 'Khan Al-Wakala Library',
    category: 'Study & Culture',
    rating: 4.7,
    reviews: 59,
    area: 'Khan Al-Wakale, Old City',
    description:
      'Serene reading chambers inside the old khan, with stone arches and quiet tables.',
    hours: '9:00 AM – 6:00 PM',
    priceTier: 1,
    priceMin: 0,
    priceMax: 15,
    amenities: ['Free Wi-Fi', 'Quiet Zone', 'Study Tables'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaT2giXeRzfdcYLF3aaCQQ0FiKM3lqFgJTDuf283gTCFNZQSsaM-QZnIksJMU8OjvFRVRlON_E7LVr85KT6oKQp7He_ewAwDG9eacLmMgQXPg8EVnJHbFhT3n7L8sKbRTYOxxsRrWd5rNul5c48Y0KzKn61zTLCVTfkK3o_cKa3EHxbJx_K8d9rLYSqc1Mg3rtH9NcJI2oUoitpJOWtewXjhc0oJkItQQuI8BH25A',
    lat: 32.2214,
    lng: 35.2611,
  },
]

const PRICE_LABELS = ['Budget', 'Moderate', 'Upscale'] as const
const shekels = (tier: number) => '₪'.repeat(tier)
const ring =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6a2c5f]'

/* ---------- Small pieces ---------- */

  function PlaceImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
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

function Label({ children }: { children: string }) {
  return (
    <p className="text-[11px] font-medium uppercase tracking-wide text-[#8a6a80]">{children}</p>
  )
}

/* ---------- Page ---------- */

 function PlaceDetails() {
  const { id } = useParams<{ id: string }>()
  const place = PLACES.find((p) => p.id === id) ?? PLACES[0]
  // key resets the saved / copied state when the user opens another place
  return <PlaceDetailsView key={place.id} place={place} />
}

function PlaceDetailsView({ place }: { place: Place }) {
  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState(false)

  const similar = PLACES.filter((p) => p.id !== place.id).slice(0, 3)
  const { lat, lng } = place

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
  const osmUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`
  const mapEmbedUrl =
    `https://www.openstreetmap.org/export/embed.html?bbox=` +
    `${(lng - 0.006).toFixed(4)}%2C${(lat - 0.004).toFixed(4)}%2C` +
    `${(lng + 0.006).toFixed(4)}%2C${(lat + 0.004).toFixed(4)}` +
    `&layer=mapnik&marker=${lat}%2C${lng}`

  const handleShare = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: place.name, url })
      } else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    } catch {
      // the user closed the share sheet – nothing to do
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#fff6f9] via-[#fdeaf1] to-[#fbdce9] pb-20 text-[#3b2a36]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex justify-start py-4 text-xs text-[#6b5563] md:justify-end">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link to="/explore" className={`hover:underline ${ring}`}>Old City</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/cafes" className={`hover:underline ${ring}`}>Historic Cafés</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-[#5b2150]">{place.name}</li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="grid items-center gap-8 rounded-[2rem] bg-white/40 p-6 md:p-10 lg:grid-cols-2">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d6f0dc] px-3 py-1 font-medium text-[#1f6b3a]">
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {place.category}
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-[#5b2150]">
                ★ {place.rating.toFixed(1)} ({place.reviews} reviews)
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-[#5b2150]">{place.area}</span>
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#5b2150] md:text-5xl">
              {place.name}
            </h1>
            {place.nameAr && (
              <p dir="rtl" lang="ar" className="mt-2 text-sm text-[#8a6a80]">
                {place.nameAr}
              </p>
            )}
            <p className="mt-5 max-w-xl text-lg leading-relaxed">{place.description}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 rounded-full bg-[#6a2c5f] px-6 py-3 font-medium text-white shadow-md transition hover:bg-[#561f4c] ${ring}`}
              >
                <span aria-hidden="true">◈</span> Get directions
              </a>
              <button
                type="button"
                aria-pressed={saved}
                onClick={() => setSaved((s) => !s)}
                className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-medium text-[#5b2150] shadow-sm transition hover:bg-[#fdf1f5] ${ring}`}
              >
                <span aria-hidden="true">{saved ? '♥' : '♡'}</span> {saved ? 'Saved' : 'Save place'}
              </button>
              <button
                type="button"
                onClick={handleShare}
                className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-medium text-[#5b2150] shadow-sm transition hover:bg-[#fdf1f5] ${ring}`}
              >
                <span aria-hidden="true">⤴</span> {copied ? 'Link copied' : 'Share'}
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
              <PlaceImage src={place.image} alt={place.name} className="h-full w-full" />
              {place.imageLabel && (
                <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 text-xs text-white backdrop-blur">
                  {place.imageLabel}
                </span>
              )}
              {place.imageCredit && (
                <span className="absolute bottom-3 right-3 text-[11px] text-white/90 drop-shadow">
                  {place.imageCredit}
                </span>
              )}
            </div>
            {place.liveEvent && (
              <span className="absolute -bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#3b2a36] shadow-md">
                <span aria-hidden="true">♪</span> {place.liveEvent}
              </span>
            )}
          </div>
        </section>

        {/* Key information + location */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section aria-labelledby="key-info" className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 id="key-info" className="text-xl font-semibold text-[#5b2150]">
                Key Information
              </h2>
              <span className="rounded-full bg-[#d6f0dc] px-3 py-1 text-xs font-medium text-[#1f6b3a]">
                Open Now
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-[#fdf1f5] p-4">
                <Label>Opening hours</Label>
                <p className="mt-2 text-lg font-semibold">{place.hours}</p>
                {place.hoursNote && <p className="mt-1 text-sm text-[#6b5563]">{place.hoursNote}</p>}
              </div>
              <div className="rounded-xl bg-[#fdf1f5] p-4">
                <Label>Price range</Label>
                <p className="mt-2 text-lg font-semibold">
                  <span aria-hidden="true">{shekels(place.priceTier)}</span>{' '}
                  ({PRICE_LABELS[place.priceTier - 1]})
                </p>
                <p className="mt-1 text-sm text-[#6b5563]">
                  {place.priceMin} - {place.priceMax} ILS per person
                </p>
              </div>
            </div>

            {place.bestTime && (
              <div className="mt-3 rounded-xl bg-[#fdf1f5] p-4">
                <Label>Best time to visit</Label>
                <p className="mt-2 leading-relaxed">{place.bestTime}</p>
              </div>
            )}

            <div className="mt-6">
              <Label>Available amenities</Label>
              <ul className="mt-3 flex flex-wrap gap-2">
                {place.amenities.map((a) => (
                  <li key={a} className="rounded-full bg-[#f6e6ee] px-3 py-1.5 text-xs font-medium text-[#5b2150]">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section aria-labelledby="location" className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <h2 id="location" className="text-xl font-semibold text-[#5b2150]">
                Location &amp; Surrounding Alleys
              </h2>
              <span className="shrink-0 text-xs text-[#6b5563]">Walk-only zone</span>
            </div>

            <div className="relative mt-5 overflow-hidden rounded-2xl">
              <iframe
                title={`Map showing ${place.name}`}
                src={mapEmbedUrl}
                loading="lazy"
                className="h-64 w-full border-0"
              />
              {place.landmark && (
                <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs shadow">
                  {place.landmark}
                </span>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6b5563]">
              <p>{place.nearby ?? place.area}</p>
              <a
                href={osmUrl}
                target="_blank"
                rel="noreferrer"
                className={`font-medium text-[#5b2150] hover:underline ${ring}`}
              >
                Open street map →
              </a>
            </div>
          </section>
        </div>

        {/* Similar places */}
        <section aria-labelledby="similar" className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wide text-[#3d5a45]">
                <span className="h-1.5 w-6 rounded-full bg-[#3d5a45]" />
                More in Jabal An-Nar
              </p>
              <h2 id="similar" className="mt-1 text-2xl font-semibold text-[#5b2150]">
                Similar places you might like
              </h2>
            </div>
            <Link to="/explore" className={`text-sm font-medium text-[#5b2150] hover:underline ${ring}`}>
              View all Old City spots →
            </Link>
          </div>

          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {similar.map((p) => (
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
                    <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white">
                      ★ {p.rating.toFixed(1)}
                    </span>
                  </div>
                  <div className="px-2 pb-2 pt-4">
                    <h3 className="font-semibold text-[#5b2150]">{p.name}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-[#6b5563]">{p.description}</p>
                    <div className="mt-3 flex items-center justify-between text-xs text-[#6b5563]">
                      <span>{p.hours}</span>
                      <span>
                        <span aria-hidden="true">{shekels(p.priceTier)}</span> ({p.priceMin} - {p.priceMax} ILS)
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
export default PlaceDetails;