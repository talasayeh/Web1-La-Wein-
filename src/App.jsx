

import { useState } from 'react'
import './App.css'

const places = [
  {
    name: 'Diwan Al-Yasmeen',
    type: 'Heritage Courtyard',
    price: '15–30 ILS',
    rating: '4.8',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8xz7EaT95btp4plYtB9OUZ0Oc_-qd9eQEtPjMz0qdG3ToX3YqY5RVTg-5yIyfiVRMMnHowhf_kBvJi3D9M7G6B6wgo8ot6WWIpPIcKrDQtIbG0OpLiB3fPOKArhqEMHizU351mK21txbi8oJgchdnpIFk-7nGSn0rOUC4cQgkfbknH1ZcvbTSxSG_gK_OkTHh3GXLYQJYx8M_OPEIUgmXIAr_joxtCewS3QZ64QM'
  },
  {
    name: 'Al-Aqsa Knafeh Salon',
    type: 'Traditional Sweets',
    price: '15–35 ILS',
    rating: '4.9',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAr6QlcTJiKbQtAK2Pb9BaTMZ8WeKAkc7BFeRqSidk3NcwJkMahpvIB6ZociSadRajcUK9OwP4t9MwYvCusLc4ItOM3svCQ_SmHJtHuxD6rgyOym8sJB33YvSf1XnV2SxexLNXPZm65akPzrLfxnWk89_H6fett3vU6FjSI4aokCHvWhLmThywcsf-DDnMjvpc3wb7ouYsxc8LxgL1T7kAft7KJrLHWJxq8PmDQbow'
  },
  {
    name: 'Saha View Terrace',
    type: 'Outdoor Café',
    price: '25–50 ILS',
    rating: '4.7',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVzRuFJneJm7weh5IpQrMdIOHTX3Vnq2TUURnX3QkEnr0NNHQneNkgdcT3oyljVSVfrfI71kXxLGvlDoHp5vUtbmD13KLk-F7IK-LyJqADQBwipbjswpf6pj9SM8TdToG9Ci_YT38BFtn4s8JariSXgSFTNmE4h3PTnEx1yL8y-kMxp3SoM6Tq_M_u4ClImppW4b_HZXrpW2-L95oFCV9VWR6FW1_ZvgH7DkqjXXg'
  }
]

function App() {
  const [saved, setSaved] = useState(false)

  return (
    <div className="min-h-screen bg-[#fff8f9] text-[#492d40]">

      {/* Navbar */}
      <nav className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 border-b border-pink-100 bg-white px-6 py-5 md:px-12">

        <h2 className="text-2xl font-bold">
          La Wein<span className="text-[#bd719a]">?</span>
        </h2>

        <div className="flex flex-wrap gap-5 text-sm">
          <a href="#">Find a place</a>
          <a href="#">Explore</a>
          <a href="#">Saved</a>
          <a href="#">About</a>
        </div>

        <button className="rounded-full bg-[#75456f] px-6 py-3 text-sm text-white hover:bg-[#593452]">
          Find my place
        </button>
      </nav>

      {/* Hero */}
      <main className="mx-auto max-w-7xl px-6 md:px-12">

        <section className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-16">

          <div>
            <div className="mb-6 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-[#f5e5ed] px-4 py-2">
                Café & Heritage
              </span>
              <span className="rounded-full bg-[#f5e5ed] px-4 py-2">
                ★ 4.9 (128 reviews)
              </span>
              <span className="rounded-full bg-[#f5e5ed] px-4 py-2">
                Old City, Nablus
              </span>
            </div>

            <h1 className="mb-5 text-4xl font-bold leading-tight md:text-5xl">
              Al-Basha Courtyard & Café
            </h1>

            <p className="mb-5 text-lg text-[#956b86]">
              حوش ومقهى الباشا العريق
            </p>

            <p className="mb-8 leading-8 text-gray-600">
              Tucked away behind an ancient arched alleyway near
              Bab Al-Saha, Al-Basha is a restored courtyard featuring
              traditional stone architecture, beautiful details,
              and a peaceful atmosphere. Perfect for afternoon coffee
              and quiet conversations.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.openstreetmap.org/search?query=Al-Basha%20Nablus"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#75456f] px-6 py-3 text-white"
              >
                Get directions ↗
              </a>

              <button
                onClick={() => setSaved(!saved)}
                className="rounded-full border border-[#75456f] px-6 py-3"
              >
                {saved ? '♥ Saved' : '♡ Save place'}
              </button>

              <button
                onClick={() => navigator.clipboard.writeText(window.location.href)}
                className="rounded-full border border-[#75456f] px-6 py-3"
              >
                Share ↗
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-[30px] shadow-lg">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrOgM7dy7vhMLfZ7FG1xQTFSFoI3-WC-VGGJmCEzQGcjMYqUua9pa5G8W9B26umQ1A0rl3iLEqo_SALbkH90DBRM6lm3ngRHALbxXbYRe6cKwQ5irShrmtblZcGu4d5gg3oafh0Iak0m3p6SBKWE5041DjEqaKxkAstdnQRDgZz-pzAZYfCFKkpZxmtGMnE5rGZ8fYB9MeCh8uVUgZJRy7eJszMbcApaVwF3GEjZU"
              alt="Traditional café courtyard"
              className="h-[380px] w-full object-cover"
            />
          </div>

        </section>

        {/* Information and Location */}
        <section className="grid gap-7 py-10 md:grid-cols-2">

          <div className="rounded-3xl bg-white p-7 shadow-sm">
            <div className="mb-7 flex items-center justify-between">
              <h2 className="text-xl font-bold">Key Information</h2>
              <span className="rounded-full bg-green-100 px-4 py-2 text-xs text-green-800">
                Open Now
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">

              <div className="rounded-2xl bg-[#fff5f8] p-4">
                <p className="mb-3 text-xs text-gray-500">OPENING HOURS</p>
                <h3 className="font-bold">8 AM – 11 PM</h3>
                <p className="mt-2 text-xs text-gray-500">Daily</p>
              </div>

              <div className="rounded-2xl bg-[#fff5f8] p-4">
                <p className="mb-3 text-xs text-gray-500">PRICE RANGE</p>
                <h3 className="font-bold">₪₪ Moderate</h3>
                <p className="mt-2 text-xs text-gray-500">20–45 ILS</p>
              </div>

            </div>

            <div className="mt-4 rounded-2xl bg-[#fff5f8] p-4">
              <p className="mb-3 text-xs text-gray-500">BEST TIME TO VISIT</p>
              <p className="text-sm leading-7">
                Late afternoon for a relaxing atmosphere
                and beautiful natural light.
              </p>
            </div>

            <div className="mt-6">
              <h3 className="mb-4 font-bold">Available Amenities</h3>
              <div className="flex flex-wrap gap-2">
                {['Free Wi-Fi', 'Outdoor Seating', 'Quiet Zone',
                  'Cash & Cards', 'Specialty Coffee'].map(item => (
                  <span key={item} className="rounded-full bg-[#f5e5ed] px-4 py-2 text-xs">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="rounded-3xl bg-white p-7 shadow-sm">
            <h2 className="mb-5 text-xl font-bold">
              Location & Surrounding Alleys
            </h2>

            <div className="flex h-[280px] flex-col items-center justify-center rounded-2xl bg-[#f2e9e5] text-center">
              <span className="text-5xl">📍</span>
              <h3 className="mt-4 font-bold">Al-Basha Courtyard</h3>
              <p className="mt-2 text-sm text-gray-500">
                Old City, Nablus, Palestine
              </p>
              <a
                href="https://www.openstreetmap.org/search?query=Old%20City%20Nablus"
                target="_blank"
                rel="noreferrer"
                className="mt-5 rounded-full bg-[#75456f] px-5 py-3 text-sm text-white"
              >
                Explore the map ↗
              </a>
            </div>

            <p className="mt-5 text-sm text-gray-500">
              Discover the historic streets and surrounding
              landmarks of Nablus Old City.
            </p>
          </div>

        </section>

        {/* Similar Places */}
        <section className="py-14">

          <div className="mb-8">
            <p className="mb-2 text-xs font-bold tracking-widest text-[#b17b9b]">
              DISCOVER MORE
            </p>
            <h2 className="text-3xl font-bold">
              Similar places you might like
            </h2>
            <p className="mt-3 text-sm text-gray-500">
              Explore more beautiful spots around Nablus.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {places.map(place => (
              <article
                key={place.name}
                className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={place.image}
                  alt={place.name}
                  className="h-52 w-full object-cover"
                />

                <div className="p-5">
                  <div className="mb-3 flex justify-between text-xs">
                    <span className="text-[#a16e91]">{place.type}</span>
                    <span>★ {place.rating}</span>
                  </div>

                  <h3 className="mb-4 text-lg font-bold">
                    {place.name}
                  </h3>

                  <div className="flex justify-between border-t border-pink-100 pt-4 text-xs text-gray-500">
                    <span>Explore place</span>
                    <span>{place.price}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

        </section>

      </main>

      {/* Footer */}
      <footer className="mt-10 bg-[#f4e5ed] px-6 py-12 md:px-12">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">

          <div className="max-w-md">
            <h2 className="mb-4 text-2xl font-bold">La Wein?</h2>
            <p className="text-sm leading-7 text-gray-600">
              Helping you discover quiet corners, lively tables,
              and timeless heritage across Nablus Old City and beyond.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm">
            <a href="#">Home</a>
            <a href="#">Find a Place</a>
            <a href="#">Explore</a>
            <a href="#">Saved Places</a>
            <a href="#">Contact</a>
          </div>

        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-[#e3cbd9] pt-6 text-xs text-gray-500">
          © 2026 La Wein? All rights reserved.
          <span className="float-right">Nablus, Palestine</span>
        </div>

      </footer>

    </div>
  )
}

export default App
