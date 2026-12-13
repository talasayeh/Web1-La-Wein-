type Site = {
  name: string;
  type: string;
  era: string;
  description: string;
  visit: string;
  price: string;
  image: string;
};

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA5BpSdihh8lK9g1yIu243cAlRJ-kiXRc3oSARZgYJGqcS9Ihf7_eut0R9TbHGERYc6qDbmRkZ-WW8qXEPkzEvlF_gme-__THX1IIp-XurErg1mY1np6GvH0MWkkyN_bMHoC0fGH5hRAtIrK1hiO1fT90wiHUW-cNNdIYH8r9Ks4zy66aPhJYHoDyVsCh6Z8aufvUH1wUA2pHjSeYbF2pJUc9cnmDoF2a2hz3E_zDM";

const sites: Site[] = [
  { name: "Manara Clock Tower & Bab Al-Saha", type: "Ottoman Landmark", era: "Built 1901",
    visit: "1 hr visit", price: "Free entry",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4ljVOTXAjU-LmY_E8TSmI03PdfwWj69H7hzeYNQGNSHghtBDkcff41dGZtrKAKEPqL6-XNJHeCK5oU87cqUVDZpmVwEdXOd-EyNuGnJg6n0ENWKvyQNF_3hD_GJvi8KeGWmGPvGF-XY8YL0AyLlZyBvnEV_21i3Kw8lypScXzQIdAIqwrOKv5TJTAvNYRdTPegfwn8y81DhVErroar61Jn2zcShW_vOQV9cb9QxM",
    description: "The beating communal heart of Nablus, commissioned by Sultan Abdulhamid II to celebrate his silver jubilee." },
  { name: "Hammam Al-Shifa", type: "17th-Century Bathhouse", era: "Active since 1624",
    visit: "2–3 hrs visit", price: "$$ Medium",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAO8LlabWmhe7nGeU9v_jk2JyX1LAQ4-_bFdVtV1gsJU-kr7llsGzLHjerWPnVEZoP5JgrcnT3MWG7pILaZjxbMZ8GLf4MHh4HF8geAxDcpzlndOqXC1jp52Z4gl0kVF4Xo3LtFTCZHbdDY0WsVFCo73IfvHexXJm0VdX2_GUcfgHmlmZSwhUJBtOAZOsGTiKYCQOzSZVfu5700FcWZ6WDv5jCXiUix-HiJWmpbvc",
    description: "Step into four centuries of bathhouse rituals. Domed steam chambers punctured by colored glass." },
  { name: "Khan Al-Tujjar", type: "16th-Century Market", era: "Ottoman Caravanserai",
    visit: "2 hrs visit", price: "Free walk",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0xng7W3NF0o8wkki1lj_9fAi7wI1LjeRhN8ixjimH-c3xwxheI4XV4OUtqP07KkJTPAAUi8GfobGaHL6KJbbfKJUJLZQ4E3Pl0FOFtXVhcuK8GOLY8p9BsP0PYy-p_Lepq473u5FwDAiSO3_16X7tKtfKyFraYITYlfZpOGvh4ziGwRPN7hHhIrLPGXHeROi1RTVAn4j38K2hvL9xRsIs0R-_TjXy2oa_5dMhjzY",
    description: "Built in 1569 by Mustafa Pasha, these covered stone passages served as the primary trading hall." },
  { name: "Tuqan Soap Factory & Heritage Center", type: "Nabulsi Olive Oil Soap",
    era: "Traditional Masbana", visit: "1.5 hrs visit", price: "$ Budget",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDYcAUpmKB6Oo-gUDxsQS3Rp2t0M7f45HhnG4yG8lWSfdJQzv1tVg59kvDq07DlkVF_XAZjLd7qCfrgnLM0UcjsarrP_L1NitLJSuAZIk9JF_fxRqZ2gp1J9yuB4fT5_HuWeBRnkgCzSWq3cZX5Spzqg2N1OWIdTccC395BxBk7Ip_Qqx_yu3MktVi5lRsBxUApOm2WLEP_MEKYJLgUr1-Z9Vb-HyZ-WY9Lfy7WpFA",
    description: "Observe centuries-old olive oil soap making, towering drying cones, and traditional craftsmanship." },
  { name: "Hammam Al-Hana", type: "Historic Bathhouse", era: "Traditional Lounge",
    visit: "2 hrs visit", price: "$$ Medium",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjESHN8SzLy0SzLD3Rh9Z8TsmQW5pubGSLEw_6HVx8dxQaRiHaKX0JzRYaIfoYo-A1CKIJi83Dw1YShhHBkv3Ttsd_YAXZh2q1F59VEoamC80RL1-zklhP8G1QoWnYhMS902GnvDU4hX1YJjV8svFe6kz5aJIaWxoMTGoZFzRQRpYoiDHfFrlIIniN8KVkhRRx4_iYkUTixz1JaFcC2uUSdYfbE6v1qOfFW-oejTg",
    description: "Known as the “Turkish Bath of the Court,” featuring a spectacular domed reception foyer." },
  { name: "An-Nasr Mosque & Historic Arcades", type: "Mamluk & Ottoman",
    era: "Central Sanctuary", visit: "1 hr visit", price: "Free entry",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBm9p4GAjR53RDekJmU7uSq5TLBVsOmQTeWCikBMX_wVWHR0P7atP4e6pDsyS8G3hdSLYSZcMZ4Kv-Xt3uo7shVeB3mvleOer3hd_YXOqmimDaL8ABVEkjoRgp1pfCHTMgB0BLRXXbJmOiXFcXtLkMPfc-ZoMTcw3yPg2GN_jumUx05nqWdXVy_eh2wkDk4hRc2wvn0mktMPzWjuAv2P6JVUGZh1RB_WaGk77lnXxA",
    description: "Rising above the public square, this landmark blends Byzantine foundations with later vaulting." },
];

const categories = ["All", "Cafés", "Restaurants", "Historical sites", "Nature spots", "Study areas"];

const chip = (active: boolean) =>
  `rounded-full px-4 py-1.5 text-sm ${active ? "bg-[#6d3059] text-white" : "bg-white hover:bg-pink-100"}`;

function HistoricalSites() {
  return (
    <main className="min-h-screen bg-[#fdf1f5] text-neutral-800">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <header className="grid items-center gap-6 rounded-3xl bg-pink-100 p-6 md:grid-cols-[1fr_360px]">
          <div>
            <h1 className="text-5xl font-semibold text-[#5c2a4a]">Historical sites</h1>
            <p className="mt-3 max-w-lg text-neutral-600">
              Walk through centuries of Nablus. From Ottoman clock towers and ancient soap factories to
              17th-century Turkish hammams and Roman ruins.
            </p>
          </div>
          <figure className="h-52 overflow-hidden rounded-b-2xl rounded-t-[140px] bg-pink-200">
            <img src={HERO_IMAGE} alt="Al-Manara Clock Tower" className="h-full w-full object-cover" />
          </figure>
        </header>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((c) => (
            <button key={c} type="button" className={chip(c === "Historical sites")}>{c}</button>
          ))}
        </div>

        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sites.map((s) => (
            <article key={s.name} className="flex flex-col rounded-3xl bg-white p-3 shadow-sm">
              <div className="h-56 overflow-hidden rounded-b-xl rounded-t-[130px] bg-pink-100">
                <img src={s.image} alt={s.name} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <p className="mt-3 text-xs">{s.type} · {s.era}</p>
              <h2 className="mt-2 font-semibold text-[#5c2a4a]">{s.name}</h2>
              <p className="mt-1 line-clamp-2 text-sm text-neutral-600">{s.description}</p>
              <p className="mt-3 flex justify-between text-xs">
                <span>{s.visit}</span>
                <span>{s.price}</span>
              </p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

export default HistoricalSites;