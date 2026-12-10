
import { useState } from "react";

type Space = {
  name: string;
  badge: string;
  rating: number;
  description: string;
  tags: string[];
  vibes: string[];
  image: string;
};

const spaces: Space[] = [
  { name: "Khan Al-Wakala Study Chambers", badge: "Historic Library", rating: 4.9, image: "/images/wakala.jpg",
    description: "Restored cross-vaulted Ottoman hall with silent desk zones, power outlets at every seat, and fiber Wi-Fi.",
    tags: ["2–4 hrs", "Free admission", "120 Mbps"], vibes: ["Quiet Vaults", "High-Speed Wi-Fi"] },
  { name: "Nablus Municipal Cultural Library", badge: "Public Archives", rating: 4.8, image: "/images/library.jpg",
    description: "Spacious natural sunlight, extensive heritage book archives, and dedicated silent study carrels.",
    tags: ["3 hrs", "Free access", "Strict silence"], vibes: ["Quiet Vaults"] },
  { name: "Diwan Al-Amad Quiet Study Loft", badge: "Serene Loft", rating: 4.8, image: "/images/diwan.jpg",
    description: "Quiet mezzanine above a historic courtyard with specialty pour-overs, herbal tea, and ambient light.",
    tags: ["2–3 hrs", "Budget $", "Specialty Coffee"], vibes: ["Specialty Espresso"] },
  { name: "The Old Soap Factory Co-Working Nook", badge: "Creative Hub", rating: 4.9, image: "/images/soap.jpg",
    description: "High limestone ceilings, modern ergonomic desks, meeting booths, and high-speed fiber internet.",
    tags: ["4 hrs", "Medium $$", "Outlets per desk"], vibes: ["High-Speed Wi-Fi", "Group Rooms"] },
  { name: "Rafidia Garden Study Café", badge: "Green Terrace", rating: 4.7, image: "/images/rafidia.jpg",
    description: "Quiet outdoor botanical seating shaded by bougainvillea, ample charging points, and quiet corners.",
    tags: ["2–3 hrs", "Budget $", "Outdoor garden"], vibes: ["Specialty Espresso", "Late Night Study"] },
  { name: "Al-Najah University Valley Commons", badge: "Academic Lounge", rating: 4.8, image: "/images/najah.jpg",
    description: "Bright, airy study floor with collaborative whiteboards, silent study pods, and a specialty coffee bar.",
    tags: ["3 hrs", "Free / Student", "Whiteboards"], vibes: ["Group Rooms"] },
];

const categories = ["All", "Cafés", "Restaurants", "Historical sites", "Nature spots", "Study areas"];
const vibes = ["All Spaces", "Quiet Vaults", "High-Speed Wi-Fi", "Specialty Espresso", "Late Night Study", "Group Rooms"];
const perks = ["Outlets at 92% of desks", "Verified silent zones", "50–200 Mbps fiber"];
const essentials = [
  { title: "High-speed Fiber Wi-Fi", text: "Verified bandwidth tested for smooth video calls and research." },
  { title: "Quiet & Silent Zones", text: "Polite acoustic etiquette with designated talking and whisper rooms." },
  { title: "Abundant Power Outlets", text: "Desk-level plugs and charging hubs for multiple devices." },
  { title: "Cardamom Tea & Espresso", text: "Local sage brews, Turkish coffee with cardamom, and pour-overs." },
];

const chip = (active: boolean) =>
  `rounded-full px-4 py-1.5 text-sm transition-colors ${
    active ? "bg-[#7a3b63] text-white" : "bg-white text-neutral-700 hover:bg-pink-100"
  }`;

 function StudyAreas() {
  const [vibe, setVibe] = useState("All Spaces");
  const [query, setQuery] = useState("");

  const visible = spaces.filter(
    (s) =>
      (vibe === "All Spaces" || s.vibes.includes(vibe)) &&
      `${s.name} ${s.description}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <main className="min-h-screen bg-[#fdf1f5] text-neutral-800">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-10">
        <header className="grid items-center gap-8 md:grid-cols-[1fr_360px]">
          <div>
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-900">
              Acoustic sanctuary & focused work
            </span>
            <h1 className="mt-3 text-5xl font-semibold text-[#5c2a4a]">Study areas</h1>
            <p className="mt-3 max-w-md text-neutral-600">
              Quiet places with Wi-Fi where you can focus. Peaceful stone libraries, serene vaulted study salons,
              sunny reading terraces, and student-friendly work hubs across Nablus.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2 text-xs">
              {perks.map((p) => (
                <li key={p} className="rounded-full bg-white px-3 py-1.5">{p}</li>
              ))}
            </ul>
          </div>
          <figure className="relative h-80 overflow-hidden rounded-b-2xl rounded-t-[180px] bg-pink-200">
            <img src="/images/hero.jpg" alt="Student working in Khan Al-Wakala" className="h-full w-full object-cover" />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-lg bg-white/90 p-3 text-xs">
              <strong className="block text-sm">Khan Al-Wakala Vaults</strong>
              Recommended this afternoon • Ambient • 38 dB
            </figcaption>
          </figure>
        </header>

        <nav className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} type="button" className={chip(c === "Study areas")}>{c}</button>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-white/70 p-3">
          <span className="text-xs font-semibold">Study vibes:</span>
          {vibes.map((v) => (
            <button key={v} type="button" aria-pressed={vibe === v} onClick={() => setVibe(v)} className={chip(vibe === v)}>
              {v}
            </button>
          ))}
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search quiet library, work café..."
            className="min-w-52 flex-1 rounded-full border border-pink-100 px-4 py-1.5 text-sm"
          />
        </div>

        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((s) => (
            <article key={s.name} className="flex flex-col rounded-2xl bg-white p-3 shadow-sm">
              <div className="relative h-44 overflow-hidden rounded-xl bg-pink-100">
                <img src={s.image} alt={s.name} className="h-full w-full object-cover" />
                <span className="absolute left-2 top-2 rounded-full bg-green-100 px-2 py-0.5 text-xs">{s.badge}</span>
                <span className="absolute right-2 top-2 rounded-full bg-white px-2 py-0.5 text-xs">☆ {s.rating}</span>
              </div>
              <h2 className="mt-3 font-semibold text-[#5c2a4a]">{s.name}</h2>
              <p className="mt-1 line-clamp-2 text-sm text-neutral-600">{s.description}</p>
              <ul className="my-3 flex flex-wrap gap-1.5 text-xs">
                {s.tags.map((t) => (
                  <li key={t} className="rounded-full bg-pink-50 px-2 py-1">{t}</li>
                ))}
              </ul>
              <a href="#" className="mt-auto flex justify-between border-t border-pink-100 pt-3 text-sm">
                View study space <span aria-hidden>→</span>
              </a>
            </article>
          ))}
          {visible.length === 0 && <p>No spaces match. Try another filter or search word.</p>}
        </section>

        <section className="grid gap-4 rounded-2xl bg-white p-5 lg:grid-cols-[1fr_2fr]">
          <div>
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs">Standardized Experience</span>
            <h2 className="mt-3 text-xl font-semibold text-[#5c2a4a]">Study Essentials in Nablus Old City</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Every spot tagged on La Wein? is independently reviewed for comfortable seating, acoustic calm,
              uninterrupted electricity, and welcoming hospitality.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {essentials.map((e) => (
              <div key={e.title} className="rounded-xl bg-pink-50 p-3">
                <h3 className="text-sm font-semibold">{e.title}</h3>
                <p className="mt-1 text-xs text-neutral-600">{e.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}export default StudyAreas;
