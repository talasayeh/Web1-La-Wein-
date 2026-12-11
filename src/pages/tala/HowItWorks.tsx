function HowItWorks() {
  return (
    <section className="mx-4 mt-16 md:mx-10">
      <h2 className="text-4xl font-medium text-[#5e2a56] md:text-5xl">
        How it works
      </h2>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="relative overflow-hidden rounded-3xl bg-white p-8">
          <div className="relative">
            <p className="text-xs font-semibold tracking-wider">STEP 01</p>
            <h3 className="mt-3 text-2xl font-medium text-[#5e2a56]">
              Pick your mood
            </h3>
            <p className="mt-3 text-[#3d2a3a]">
            Whether you need a secluded corner for focused work, a loud terrace with sweet tea,
            or a romantic patio beneath stone jasmine
            trellises.
            </p>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-white p-8">
          <div className="relative">
            <p className="text-xs font-semibold tracking-wider">STEP 02</p>
            <h3 className="mt-3 text-2xl font-medium text-[#5e2a56]">
              Set your time
            </h3>
            <p className="mt-3 text-[#3d2a3a]">
              From a quick 45-minute Turkish coffee break near Khan al-Tujjar to
              a full day winding along olive groves and Turkish baths.
            </p>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-white p-8">
          <div className="relative">
            <p className="text-xs font-semibold tracking-wider">STEP 03</p>
            <h3 className="mt-3 text-2xl font-medium text-[#5e2a56]">
              Set your budget
            </h3>
            <p className="mt-3 text-[#3d2a3a]">
              Straightforward pricing indicators. Modest street bites, artisan
              bakery visits, or celebratory multi-course feasts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
export default HowItWorks;