

// AboutPage.tsx — React + TypeScript + Tailwind
// ضعي الصور في مجلد public/images أو غيّري المسارات هنا
const IMAGES = {
  hero: "/images/nablus-old-city.jpg",
  heritage: "/images/heritage.jpg",
};

interface Principle {
  title: string;
  text: string;
}

interface Step {
  title: string;
  text: string;
  tag: string;
  icon: string;
}

const NAV_LINKS: string[] = ["Find a place", "Explore", "Saved", "About"];

const PRINCIPLES: Principle[] = [
  {
    title: "Centuries of Heritage, Zero Clutter",
    text: "Authentic local knowledge curated alongside Old City families, stone carvers, and generational cafe owners.",
  },
  {
    title: "Intuitive 3-Question Matching",
    text: "Mood, pacing, and budget tailored to your exact present moment. No algorithmic clutter, no endless ratings.",
  },
  {
    title: "Local Palestinian Pride",
    text: "Championing family-owned woodfire bakeries, olive oil soapmakers, spice alchemists, and quiet hillside lookouts.",
  },
];

const STEPS: Step[] = [
  {
    title: "Pick your mood",
    text: "Chill courtyards, social rooftop terraces, romantic gardens, or quiet, focused study nooks drenched in afternoon light.",
    tag: "12 unique vibe filters",
    icon: "☺",
  },
  {
    title: "Set your time",
    text: "A quick 45-minute Turkish coffee break between errands, an unhurried lazy midday, or a full day across ancient ridges.",
    tag: "45 min to all-day paths",
    icon: "◷",
  },
  {
    title: "Set your budget",
    text: "Modest street bites, artisan bakery visits, copper-pan knafeh tastings, or celebratory multi-course feasts.",
    tag: "Transparent price tiers",
    icon: "$",
  },
];

const card = "rounded-2xl bg-white shadow-sm";
const small = "text-xs font-semibold text-[#7b4a68]";

function Navbar() {
  return (
    <header className="sticky top-0 z-10 bg-[#fdf6f9]/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <span className="font-bold text-[#5b2347]">La Wein?</span>
        <ul className="order-last flex w-full justify-center gap-6 text-sm md:order-none md:w-auto">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a href="#" className="hover:text-[#7b3b66]">{link}</a>
            </li>
          ))}
        </ul>
        <button className="rounded-full bg-[#7b4a68] px-4 py-2 text-sm text-white hover:bg-[#5b2347]">
          Find my place
        </button>
      </nav>
    </header>
  );
}

 function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fdf6f9] to-[#fbe4ef] text-[#3d2a36]">
      <Navbar />

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-8">
        {/* العنوان */}
        <section className="text-center">
          <h1 className="text-4xl font-bold text-[#5b2347] md:text-5xl">About La Wein?</h1>
          <p className="mx-auto mt-3 max-w-md text-sm">
            Helping people in Nablus decide where to go without endless scrolling or decision fatigue.
          </p>
        </section>

        {/* الصورة الرئيسية */}
        <section className="relative overflow-hidden rounded-2xl">
          <img src={IMAGES.hero} alt="Old City of Nablus" className="h-64 w-full object-cover md:h-[420px]" />
          <div className="absolute bottom-3 left-3 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-white/90 px-3 py-1">Bab Al-Saha • Old City Clocktower</span>
            <span className="rounded-full bg-green-100 px-3 py-1 text-green-800">Living Heritage</span>
          </div>
        </section>

        {/* القصة والمبادئ */}
        <section className={`${card} grid gap-8 p-6 md:grid-cols-[3fr_2fr]`}>
          <div className="space-y-4 text-sm leading-relaxed">
            <p className={small}>Our origin & mission</p>
            <h2 className="text-2xl font-bold text-black md:text-3xl">
              From an Old City question to mindful wanderlust.
            </h2>
            <p>
              In a city steeped in four thousand years of living history, deciding where to spend an
              afternoon shouldn't feel like hard work. <strong>“La Wein?”</strong> (Arabic for{" "}
              <em>“Where to?”</em>) was born from a simple Old City ritual: gathering with friends at
              Bab Al-Saha, debating whether to drink cardamom coffee in a quiet sunlit courtyard or
              hike up Mount Gerizim.
            </p>
            <p>
              Instead of overwhelming you with endless 50-item lists and tourist traps, La Wein?
              curates authentic, verified Nablus sanctuaries. Answer three intuitive questions about
              your mood, your time, and your budget, and discover the exact corner waiting for you.
            </p>
            <blockquote className="rounded-xl bg-[#fdf0f6] p-4">
              <p className="italic">
                “A city made of stone breathes only through the people who know where its quietest
                fountains sing.”
              </p>
              <footer className="mt-1 text-xs text-gray-500">Al-Yasmina Quarter Elder • Nablus</footer>
            </blockquote>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-[#5b2347]">What Guides Every Recommendation</h3>
            <ol className="space-y-3">
              {PRINCIPLES.map((p, i) => (
                <li key={p.title} className="flex gap-3 rounded-xl bg-[#fdf0f6] p-4">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7b4a68] text-xs text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold">{p.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* طريقة العمل */}
        <section>
          <div className="mb-4 flex flex-col justify-between gap-2 md:flex-row md:items-end">
            <div>
              <p className={small}>Simple by design</p>
              <h2 className="text-3xl font-bold text-[#5b2347]">How La Wein? Works</h2>
            </div>
            <p className="max-w-sm text-sm">
              Three gentle prompts guide you straight to the right spot, bypassing the friction of
              modern discovery apps.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <article key={step.title} className={`${card} p-5`}>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-[#e3a9c4]">0{i + 1}</span>
                  <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fbe4ef]">
                    {step.icon}
                  </span>
                </div>
                <h3 className="mt-3 font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{step.text}</p>
                <span className="mt-4 inline-block rounded-md bg-green-50 px-2 py-1 text-xs text-green-800">
                  {step.tag}
                </span>
              </article>
            ))}
          </div>
        </section>

        {/* مبادرة الحفاظ على البلدة القديمة */}
        <section className={`${card} grid gap-6 p-5 md:grid-cols-2`}>
          <img src={IMAGES.heritage} alt="Old City heritage" className="h-56 w-full rounded-xl object-cover" />
          <div>
            <p className={small}>Community first: Non-Profit Heritage Preservation</p>
            <h2 className="mt-2 text-2xl font-bold text-[#5b2347]">Old City Preservation Initiative</h2>
            {/* النص الأصلي مخفي بالصورة، استبدليه بنصكم */}
            <p className="mt-3 text-sm leading-relaxed">
              Supporting generational family workshops and keeping their doors welcoming for
              generations to come.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}export default AboutPage;