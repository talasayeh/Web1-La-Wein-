import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

interface Place {
  id: string; name: string; nameAr?: string; hours: string; price: string
  description: string; image: string
}

const PLACES: Place[] = [
  {
    id: 'al-basha', name: 'Al-Basha Courtyard & Café', nameAr: 'حوش ومقهى الباشا المعماري القديم', hours: '8:00 AM – 11:00 PM', price: '₪₪ (20 - 45 ILS)',
    description: 'Tucked away behind an ancient arched alleyway near Bab Al-Saha, Al-Basha is a restored 18th-century courtyard featuring traditional cross vaults, fragrant citrus trees, and the gentlest fountain sound. Ideal for slow afternoon coffee, quiet conversations, or savoring fresh mint tea.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrOgM7dy7vhMLfZ7FG1xQTFSFoI3-WC-VGGJmCEzQGcjMYqUua9pa5G8W9B26umQ1A0rl3iLEqo_SALbkH90DBRM6lm3ngRHALbxXbYRe6cKwQ5irShrmtblZcGu4d5gg3oafh0Iak0m3p6SBKWE5041DjEqaKxkAstdnQRDgZz-pzAZYfCFKkpZxmtGMnE5rGZ8fYB9MeCh8uVUgZJRy7eJszMbcApaVwF3GEjZU',
  },
  {
    id: 'diwan-al-yasmeen', name: 'Diwan Al-Yasmeen', hours: '9:00 AM – 10:00 PM', price: '₪ (15 - 30 ILS)',
    description: 'Restored private residence courtyard draped in scented jasmine vines, famous for sage tea and cardamom coffee.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8xz7EaT95btp4plYtB9OUZ0Oc_-qd9eQEtPjMz0qdG3ToX3YqY5RVTg-5yIyfiVRMMnHowhf_kBvJi3D9M7G6B6wgo8ot6WWIpPIcKrDQtIbG0OpLiB3fPOKArhqEMHizU351mK21txbi8oJgchdnpIFk-7nGSn0rOUC4cQgkfbknH1ZcvbTSxSG_gK_OkTHh3GXLYQJYx8M_OPEIUgmXIAr_joxtCewS3QZ64QM',
  },
  {
    id: 'al-aqsa-knafeh', name: 'Al-Aqsa Knafeh Salon', hours: '7:30 AM – Midnight', price: '₪₪ (15 - 35 ILS)',
    description: 'The legendary landmark serving bubbling hot cheese knafeh alongside Turkish coffee right on the An-Nasr street.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAr6QlcTJiKbQtAK2Pb9BaTMZ8WeKAkc7BFeRqSidk3NcwJkMahpvIB6ZociSadRajcUK9OwP4t9MwYvCusLc4ItOM3svCQ_SmHJtHuxD6rgyOym8sJB33YvSf1XnV2SxexLNXPZm65akPzrLfxnWk89_H6fett3vU6FjSI4aokCHvWhLmThywcsf-DDnMjvpc3wb7ouYsxc8LxgL1T7kAft7KJrLHWJxq8PmDQbow',
  },
  {
    id: 'saha-view-terrace', name: 'Saha View Terrace', hours: '10:00 AM – 11:30 PM', price: '₪₪ (25 - 50 ILS)',
    description: 'Rooftop refuge looking straight over the iconic Bab Al-Saha clock tower. Unrivaled panoramic views for sunset.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVzRuFJneJm7weh5IpQrMdIOHTX3Vnq2TUURnX3QkEnr0NNHQneNkgdcT3oyljVSVfrfI71kXxLGvlDoHp5vUtbmD13KLk-F7IK-LyJqADQBwipbjswpf6pj9SM8TdToG9Ci_YT38BFtn4s8JariSXgSFTNmE4h3PTnEx1yL8y-kMxp3SoM6Tq_M_u4ClImppW4b_HZXrpW2-L95oFCV9VWR6FW1_ZvgH7DkqjXXg',
  },
  {
    id: 'qahweh-al-manara', name: 'Qahweh Al-Manara', hours: '6:30 AM – 10:00 PM', price: '₪ (8 - 20 ILS)',
    description: 'A busy street café where regulars drink strong Arabic coffee and watch the square wake up.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdeYEXnZGWjPK_aZo1vItLRGvZWcptvimgsZiN2FhM5mMFp7Twk-eixOutTwj6uBvgiSuLchnLzzSryM440Vx7EjkcgBO5IAJJc6pJUOOBM9KArw1fJn777VzJW0pA0umHxFENStClVrp2xq_ksE-M0a_wUz_pfK4jiYX73VCLEg4sKLlifTpjiwS8kt0W2VS1Jvpa9EMm50-RJAYv2q9fk3JzRnWpRLQea3o2plg',
  },
  {
    id: 'khan-al-wakale', name: 'Khan Al-Wakale Café Lounge', hours: '10:00 AM – 11:00 PM', price: '₪₪ (20 - 40 ILS)',
    description: 'Stone arches and a quiet inner yard inside an old trading khan. A calm place to read, work, or talk.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDybjGm6oX2tuBgHtG2oyP9g-BdwRsGlPhn48IRZWGT4i6JdiZKRat-3Zc3wEPK7bcy1PROI2BUtGKZ1jKH3wfCh0e9O5oh0Jhrk6kM6wCHkVk2iPNRFZcCkz-x6-FNLGB1fr_iVb04J2u5XXeSceQgRonB99kySrxYKELhCUdO9wZBdrDh5pqcdWSyN9ageDSMNckPwHEHTH0E94U1ALAG_01Y28lcPsjAXXBWAj4',
  },
  {
    id: 'haret-al-habaleh', name: 'Haret Al-Habaleh Tea House', hours: '4:00 PM – 11:00 PM', price: '₪ (10 - 25 ILS)',
    description: 'A small tea house on a quiet lane, known for sage tea, warm bread and evening conversations.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0Gzauuh3fhyNp8Za1lPH79t-U5Lk0koFFTN3ax3rkqYyb_yzxHXVZtserSOUvDCC39TYnUjFR35015YdBZZiHwARxggIaa4vViReSvspH7Z6alBv1D5slxSi09pduPeG076zytTFaPlpJrTl-DIPZFSj6NMtbFPoQHyudDsjh9Hv6R5Q0B1HB0WA7K10oH_zq-BhFswC3CYVCZhKu0neZO1zgmh1wK7sjh2JDeLs',
  },
  {
    id: 'hammam-al-shifa', name: 'Hammam Al-Shifa', hours: '8:00 AM – 9:00 PM', price: '₪₪ (30 - 60 ILS)',
    description: 'Timeless thermal bathhouse built in the Ottoman era, still open for visitors who want a slow, warm afternoon.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGlkF3cjeQSAFqSX-1TD2gytXOMUKEeSSPA9cTJOvXrdAqhVcXpwfiy8VEgCkp07HKAgb9Ur1k066FXIzRb-KLOA2lF2KzIqBs89DNtYj_TkDzMShC3-xZLBzpDfLQH2mgA82ocmZIxb673yJSwXvEVboyRn0ZOv5VMKPG3KZveMYlVELd3PhidPmH4Nzf6Xw_E1HzViM4x0vcsHUSMGyCOoY4fotKt4cFz9GJtWw',
  },
  {
    id: 'khan-al-tujjar', name: 'Khan Al-Tujjar Walk', hours: '8:00 AM – 7:00 PM', price: '₪ (0 - 20 ILS)',
    description: 'Covered Mamluk-era merchant passage lined with spice, soap and sweets stalls.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOkW5FfnX7x1C6nPwgGBdeUd59QbbUIR3Q2umsldS3t0UokoYCCj_bMMMdQ3KQrN9I7OWsuwtuc37-lFqk4HhgExQstvee9UPMDAA4FjerNYcA79m6wHOGXROpRWzLEKLSc_HuoWZFMUKaemWJsDRFR3V2vamWaBLiU7zXHhQw-t_vSQCnfS3Yt0DhK1Ps_yRL5f-V6s-D3g1fe_jeZ16hwj25Ed5_qbSWaXnK0c8',
  },
  {
    id: 'mount-gerizim', name: 'Mount Gerizim Lookout', hours: 'Open all day', price: '₪ (0 - 15 ILS)',
    description: 'High mountain breeze overlooking the whole city and the valley below.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMEzTA-uB6Y2gzU4x0KpSgaueCsRL0bg-4OMirssk5-NhIMMGtdTCNLguwkSb4m0vocutYhWPMMgLhQwS1VqIJYy_v3W1EtDFk_Qm-6QnhqDmROO4NNBH_xo6ePJRuaD6bKJqqQ78MxRECErHCV_-W5eO7VT_Q_utfy6D_FmYCWfVBuBzypLAVKIOpUy6l1DzDp7qy2GS3I4tUqe3LeQ1vDfORQEEAb7Gi-aDTEXI',
  },
  {
    id: 'khan-al-wakala-library', name: 'Khan Al-Wakala Library', hours: '9:00 AM – 6:00 PM', price: '₪ (0 - 15 ILS)',
    description: 'Serene reading chambers inside the old khan, with stone arches and quiet tables.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaT2giXeRzfdcYLF3aaCQQ0FiKM3lqFgJTDuf283gTCFNZQSsaM-QZnIksJMU8OjvFRVRlON_E7LVr85KT6oKQp7He_ewAwDG9eacLmMgQXPg8EVnJHbFhT3n7L8sKbRTYOxxsRrWd5rNul5c48Y0KzKn61zTLCVTfkK3o_cKa3EHxbJx_K8d9rLYSqc1Mg3rtH9NcJI2oUoitpJOWtewXjhc0oJkItQQuI8BH25A',
  },
]

const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6a2c5f]'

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

function PlaceDetails() {
  const { id } = useParams<{ id: string }>()
  const place = PLACES.find((p) => p.id === id) ?? PLACES[0]
  const similar = PLACES.filter((p) => p.id !== place.id).slice(0, 3)

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#fff6f9] via-[#fdeaf1] to-[#fbdce9] pb-20 text-[#3b2a36]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex justify-start py-4 text-xs text-[#6b5563] md:justify-end">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link to="/explore" className={`hover:underline ${ring}`}>
                Old City
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/cafes" className={`hover:underline ${ring}`}>
                Historic Cafés
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-[#5b2150]">
              {place.name}
            </li>
          </ol>
        </nav>
        <section className="grid items-center gap-8 rounded-[2rem] bg-white/40 p-6 md:p-10 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-[#5b2150] md:text-5xl">{place.name}</h1>
            {place.nameAr && (
              <p dir="rtl" lang="ar" className="mt-2 text-sm text-[#8a6a80]">
                {place.nameAr}
              </p>
            )}
            <p className="mt-5 max-w-xl text-lg leading-relaxed">{place.description}</p>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
            <PlaceImage key={place.id} src={place.image} alt={place.name} className="h-full w-full" />
          </div>
        </section>
        <section aria-labelledby="similar" className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="similar" className="text-2xl font-semibold text-[#5b2150]">
              Similar places you might like
            </h2>
            <Link to="/explore" className={`text-sm font-medium text-[#5b2150] hover:underline ${ring}`}>
              View all Old City spots →
            </Link>
          </div>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {similar.map((p) => (
              <li key={p.id}>
                <article className="h-full rounded-3xl bg-white p-3 shadow-sm">
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                    <PlaceImage src={p.image} alt={p.name} className="h-full w-full" />
                  </div>
                  <div className="px-2 pb-2 pt-4">
                    <h3 className="font-semibold text-[#5b2150]">{p.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#6b5563]">{p.description}</p>
                    <div className="mt-3 flex items-center justify-between text-xs text-[#6b5563]">
                      <span>{p.hours}</span>
                      <span>{p.price}</span>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
export default PlaceDetails;
