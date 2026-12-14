import { useState } from 'react'
import { Link } from 'react-router-dom'

interface Spot {
  id: string
  name: string
  description: string
  duration: string; priceTier: 1 | 2 | 3
  image: string
}

const SPOTS: Spot[] = [
  {
    id: 'al-basha', name: 'Al-Basha Courtyard & Café',
    description: 'Restored 18th-century stone salon around a fountain courtyard with citrus trees.',
    duration: '2 hrs', priceTier: 2,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtYZkd-BEygTQZmUZymiG_hbgBr_BtOmeIM4WiJywnpT2oGoNhWINIsvSCA_rh3jxcGBxfopv3Wq4XG_MyU3_vjlS0ygCYtblfQzCDtoEF1xJ1BFCAzBTTK1asH7RjbpYeW_8Y42YHFKA4eYG8Fz-ru6_xXHL0SGlY2l4S0kq8kwlFhIWlwQodCWBrsjOZahGzuyF0dgR2M9n6KnwA422ETQjN1jqclMN14k6j4NA',
  },
  {
    id: 'al-aqsa-knafeh', name: 'Al-Aqsa Sweets',
    description: 'Legendary golden kunafa pulled fresh from the tray and served piping hot.',
    duration: '1 hr', priceTier: 1,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSrMRcHnHGro3hgy8E0PqZ4pmpEQOF7FqZlTsj30tbSnCUq6WXPxE4D-b_qKq4r5kcN9F35z1-eIXxHXXsWGRygaIyMmBMPjdFDdH9b5xOli1_CgWojvtYc8vGOp-FT64DGnkYyoS4eq893S8AQlyaqbzemKvg1_0u8G9Xwg5UWsFo47-r2zqwruFJF5VOvtDlVsqIKz35GqX3ZVUCSDP-RLF2qrFVTGf6O0DUTUA',
  },
  {
    id: 'hammam-al-shifa', name: 'Hammam Al-Shifa',
    description: 'Timeless thermal bathhouse built in the Ottoman era, still open for visitors.',
    duration: '2-3 hrs', priceTier: 2,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGlkF3cjeQSAFqSX-1TD2gytXOMUKEeSSPA9cTJOvXrdAqhVcXpwfiy8VEgCkp07HKAgb9Ur1k066FXIzRb-KLOA2lF2KzIqBs89DNtYj_TkDzMShC3-xZLBzpDfLQH2mgA82ocmZIxb673yJSwXvEVboyRn0ZOv5VMKPG3KZveMYlVELd3PhidPmH4Nzf6Xw_E1HzViM4x0vcsHUSMGyCOoY4fotKt4cFz9GJtWw',
  },
  {
    id: 'khan-al-tujjar', name: 'Khan Al-Tujjar Walk',
    description: 'Covered Mamluk-era merchant passage lined with spice and soap stalls.',
    duration: '1.5 hrs', priceTier: 1,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOkW5FfnX7x1C6nPwgGBdeUd59QbbUIR3Q2umsldS3t0UokoYCCj_bMMMdQ3KQrN9I7OWsuwtuc37-lFqk4HhgExQstvee9UPMDAA4FjerNYcA79m6wHOGXROpRWzLEKLSc_HuoWZFMUKaemWJsDRFR3V2vamWaBLiU7zXHhQw-t_vSQCnfS3Yt0DhK1Ps_yRL5f-V6s-D3g1fe_jeZ16hwj25Ed5_qbSWaXnK0c8',
  },
  {
    id: 'mount-gerizim', name: 'Mount Gerizim Lookout',
    description: 'High mountain breeze overlooking the whole city and the valley below.',
    duration: '3 hrs', priceTier: 1,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMEzTA-uB6Y2gzU4x0KpSgaueCsRL0bg-4OMirssk5-NhIMMGtdTCNLguwkSb4m0vocutYhWPMMgLhQwS1VqIJYy_v3W1EtDFk_Qm-6QnhqDmROO4NNBH_xo6ePJRuaD6bKJqqQ78MxRECErHCV_-W5eO7VT_Q_utfy6D_FmYCWfVBuBzypLAVKIOpUy6l1DzDp7qy2GS3I4tUqe3LeQ1vDfORQEEAb7Gi-aDTEXI',
  },
  {
    id: 'saha-view-terrace', name: 'Bab Al-Saha Terrace',
    description: 'Elevated tea garden offering direct views of the clock tower at sunset.',
    duration: '1.5 hrs', priceTier: 2,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCP0ZcG18cRqZysEmpi7MNcVBsCdIbd53xGu0xj2gCDCRRrIYUFDbM_iRYlU0paDTsizLUP5t8u219MDtcrXCBWfQspJHSSdvbqxLnsPd9YGZPL_adJwfmqSNxdyg8ZgXRwE8dCHxOLIjREGOnrvA5mpOQ8HbdPhIqTk5rmAnNepxO6ceVFu14KoepnaXy6Ctuw7B-aBXYGE9kb0xSeXp-IybrxELCV8UFU3KhwiOw',
  },
  {
    id: 'diwan-al-yasmeen', name: 'Diwan Al-Yasmeen',
    description: 'Tranquil courtyard draped in fragrant jasmine, known for sage tea.',
    duration: '2 hrs', priceTier: 2,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqUxq7JuLGlz8F5yupHOmUgglI6RfmZwltap6SztElemscEHSUoDwTIgkq3IHo4lH_tWWqqVfuaT32I7UeK0cOFdbBytUbNiqVASm0jLBLDDlyoKUQk_LX45eWU-FX6GBSbG4IU9QrOA9h7Aedo49Tq2AeZiWIsXp4TGW0HkiIOgqYmt1Tu1cc7oP0TPlmVh5IqRCBZkdS3K4Cg2BQUl93S4HVrul3fbBO4eMWE2I',
  },
  {
    id: 'khan-al-wakala-library', name: 'Khan Al-Wakala Library',
    description: 'Serene reading chambers inside the old khan, with stone arches and quiet tables.',
    duration: '2-4 hrs', priceTier: 1,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaT2giXeRzfdcYLF3aaCQQ0FiKM3lqFgJTDuf283gTCFNZQSsaM-QZnIksJMU8OjvFRVRlON_E7LVr85KT6oKQp7He_ewAwDG9eacLmMgQXPg8EVnJHbFhT3n7L8sKbRTYOxxsRrWd5rNul5c48Y0KzKn61zTLCVTfkK3o_cKa3EHxbJx_K8d9rLYSqc1Mg3rtH9NcJI2oUoitpJOWtewXjhc0oJkItQQuI8BH25A',
  },
]

const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1RwNZYE7mMEnZB5yaNbzibNl7-HpSwRUO870xKR5LofEoT6J84IHBE5dRR1Hdl0uNEZR3JVblqUgPQNyGVjNYSN6FLDeptd5IlJudW8H3Qffsqhx7-Q4nNQ_MhRsoDmSw6aqwABuTR3izSNUqLVpzWFRxyYZDqYjOTuubEb-EjJFqbfr_nlLtYqR5zQi8OQmm_MhxEpRszzCdwnHNUSL1p7fjcgd3Zzae3eFA0gk'

const TABS = [
  { label: 'All', to: '/explore' },
  { label: 'Cafés', to: '/cafes' },
  { label: 'Restaurants', to: '/restaurants' },
  { label: 'Historical sites', to: '/historical-sites' },
  { label: 'Nature spots', to: '/nature-spots' },
  { label: 'Study areas', to: '/study-areas' },
]

const PRICE_LABELS = ['Budget-friendly', 'Medium', 'Premium'] as const
const ring =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6a2c5f]'

function PlaceImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-gradient-to-br from-[#ead0dc] to-[#c79bb5] text-6xl font-semibold text-white/80 ${className}`}>
        {alt.charAt(0)}
      </div>
    )
  }

  return (
    <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />
  )
}

 function Explore() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#fff6f9] via-[#fdeaf1] to-[#fbdce9] pb-16 pt-6 text-[#3b2a36]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="relative flex min-h-[18rem] items-end overflow-hidden rounded-3xl md:min-h-[22rem]">
          <PlaceImage src={HERO_IMAGE} alt="Old City alley with the clock tower" className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3d1a3a]/90 via-[#5b2150]/55 to-[#5b2150]/20" />
          <div className="relative p-6 text-white md:p-10">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Explore all places</h1>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/90">
              Wander through coffee nooks, storied alleyway kitchens, historic Turkish baths, and
              peaceful mountain overlooks across Nablus.
            </p>
          </div>
        </section>
        <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-2">
          {TABS.map((t) => {
            const active = t.to === '/explore'
            return (
              <Link
                key={t.label}
                to={t.to}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${ring} ${
                  active ? 'bg-[#6a2c5f] text-white' : 'bg-white text-[#5b2150] hover:bg-[#fdf1f5]'
                }`}
              >
                {t.label}
                {active && <span className="rounded-full bg-white/25 px-2 text-[11px]">{SPOTS.length}</span>}
              </Link>
            )
          })}
        </nav>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SPOTS.map((s) => (
            <li key={s.id}>
              <article className="h-full rounded-3xl bg-white p-4 shadow-sm">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <PlaceImage src={s.image} alt={s.name} className="h-full w-full" />
                </div>
                <div className="pt-4">
                  <h2 className="font-semibold text-[#5b2150]">{s.name}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#6b5563]">{s.description}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-[#6b5563]">
                    <span>{s.duration}</span>
                    <span><span aria-hidden="true">{'₪'.repeat(s.priceTier)}</span> {PRICE_LABELS[s.priceTier - 1]}</span>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
export default Explore;