const tabs = ["All", "Cafés", "Restaurants", "Historical sites", "Nature spots", "Study areas"];

interface Space {
  name: string;
  description: string;
  image: string;
}

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAG0qwpHCBgMiW1Tb0LOm2IGo456F35gd1CJpvsf0c8hYtBIFb6bDhgc2jwa_YNKTZd14Ih1KQSdW--5-QtyENdv-y28uJvA4_n9vbocugDeSoWhEmhxHw1ZhSe4odAQcv0SG7meoXjK24R1zFqrkmWjSz7KqHZUnKLETj_nxU7kgeqP0y_9sredm_CjF7NpR39egO1mvJ18rU0I--UGgqz-LW7PAVhKisfR9RrfUY";

const spaces: Space[] = [
  { name: "Khan Al-Wakala Study Chambers",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVuwVXwf69y7Z2GRXb0tl4rX8WWGoYc6ERvVH9iItWnaRbKh4VGnU47Td2kJtjpaj43IVTarMI4NmhsopcGNK5Yc6lO865WR53NtLPlQFwSMU1yH-TbOT-m2kfkg3nLsQX5QPKDXyf879Hz8co4M0fS2Su8Wnra5t1IAE_Y41wy7LMhhA5oGQga-UoqbqBj0Sanm3zSAXlGVoIy4l1d--iSHqHBFE8fqARVF131So",
    description: "Restored cross-vaulted Ottoman hall with silent desk zones, power outlets at every seat, and fiber Wi-Fi. Free admission, 120 Mbps, ideal for 2–4 hrs." },
  { name: "Nablus Municipal Cultural Library",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBbs3bG5yTGeiz75WcuUZRy2ADh79QbqHvuCd3yyD1wAJpYpd9wzTWb_bIVklcAoc5nDdP5CFGZAuE_T8B8FZ3TY4XnyXSfm_WtT9PoqIpQpm-pKQB3z-I992S4pf_iVUFf3NFyFNZ8HMCj-m2CnQipRXjSLVW-656RJ_uRmHqrawycLNTE92fwYlQ56pFhMdi3L9T6WCRPPAxa4Up8_EDIX1YgtSoCSzm1OVtDSO8",
    description: "Spacious natural sunlight, extensive heritage book archives, and dedicated silent study carrels. Free access and strict silence, ideal for 3 hrs." },
  { name: "Diwan Al-Amad Quiet Study Loft",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLCuJT-GY3lfPgZi_bww1EMpbctiUFqltydjl39c6FVg18kWHoEUnr1Pqf0v1ix8-GjFgs_L-e1rMsNFPbVAVEXfnljh90CXKkaF1n6DA11xGqhGeysE6b1O7jcNKk_QOwi-WEBpWo7wJ6PWHEdBd7dMCUjminRC2jXT4IMFtXBtNpAGLAsfQddw0TtDCGkJ9KRpEuS1dnUIBPxeC9Y6gnH_V_LMyUkLIDsvzwbYc",
    description: "Quiet mezzanine above a historic courtyard with specialty pour-overs, herbal tea, and ambient lighting. Budget $, specialty coffee, ideal for 2–3 hrs." },
  { name: "The Old Soap Factory Co-Working Nook",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUZRB5dFY5S-s1wUnpH5Wdq2RSm9KFwMqNpwofMi23aBGeCYIRn5v-ZByoo0kqaLCV-wCzMTd2luErTayrdTih12daQwEDW8KJhm3OJr4Aes29vgbF7XiatO6mQNauJd2GNDFNRHYFst6LkJbjfvX8yPoh25U3l99tnMfH6nmhWE4P2m2ZrDi6vQ4cQQ2HRxSfdGrlfsqEQwEuXxxdki2OE78pugVWPbCBPAd9k2E",
    description: "High limestone ceilings, modern ergonomic desks, meeting booths, and high-speed fiber internet. Medium budget $$, outlets per desk, ideal for 4 hrs." },
  { name: "Rafidia Garden Study Café",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMhnXqTlVO42il8_3r6OrtStIE5f0Fei6_khR4gsJx5UmCI1s3aaKEOl6btoTm4143pgFXuRju5laQS8jvIsozmLWnqUbc50fk6H7oODd9Q-6FahFzSSzXGPGPz6KaCgH-cCTs7_APn0MMXh-rEvHXsIBA096MKLUGJG2mZBELyNqJWjJL8iGZE013a9_4kHeMnz6jn8ZQJVwaUYC3ZtBhz0M_85BcRD-vz9Yqhxw",
    description: "Quiet outdoor botanical seating shaded by bougainvillea, ample charging points, and quiet policy. Budget $, outdoor garden, ideal for 2–3 hrs." },
  { name: "Al-Najah University Valley Commons",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJ66zl_lF2_V5Rd3NsGzRuR2kEnJkqnhP49eABOwffrjh3BxLWKtRQvnZ4yzjfmzxfn4COBzBJrKSGq4JSLQZrP-B_kQS03_5K7HeNuFdry2IazyexHIZzGUmGQ2lHHsopcNe50L0MZJLZbJYKbW7t0zPwq8TkyaWqwyOM1KBbxaNgRPvRJRiQ2EaXsEUdmeKXZLXpzDMycAZLZqj0Li5fQtLBfB6PO35r-sj3HoI",
    description: "Bright, airy study floor with collaborative whiteboards, silent study pods, and specialty coffee bar. Free for students, whiteboards, ideal for 3 hrs." },
];

function StudyAreas() {
  return (
    <main className="min-h-screen bg-[#fdf0f5] text-[#2b2230]">
      <div className="mx-auto max-w-6xl p-6">
        <section className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h1 className="my-3 text-4xl font-bold text-[#5b2a4e] md:text-6xl">Study areas</h1>
            <p className="text-[#6d6070]">
              Quiet places with Wi-Fi where you can focus. Peaceful stone libraries, serene vaulted study
              salons, sunny reading terraces, and student-friendly work hubs across Nablus.
            </p>
          </div>
          <figure className="overflow-hidden rounded-t-[180px] rounded-b-2xl bg-white">
            <img src={HERO_IMAGE} alt="Khan Al-Wakala Vaults" className="h-72 w-full object-cover" />
            <figcaption className="px-5 py-3 text-sm">
              <strong className="block">Khan Al-Wakala Vaults</strong>
            </figcaption>
          </figure>
        </section>

        <nav className="mb-4 mt-8 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`rounded-full px-4 py-2 text-sm ${tab === "Study areas" ? "bg-[#6b3b5e] text-white" : "bg-white"}`}
            >
              {tab}
            </button>
          ))}
        </nav>

        <section className="my-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {spaces.map((s) => (
            <article key={s.name} className="rounded-2xl bg-white p-3 pb-5">
              <img src={s.image} alt={s.name} className="aspect-[2/1] w-full rounded-xl object-cover" />
              <h3 className="mb-1 mt-3 font-bold text-[#5b2a4e]">{s.name}</h3>
              <p className="text-sm text-[#6d6070]">{s.description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

export default StudyAreas;