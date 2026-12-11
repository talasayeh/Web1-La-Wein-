import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div className=" bg-[#fdf5f8] min-h-screen pb-10">
      <section className="relative mx-4 mt-4 overflow-hidden rounded-[40px] bg-[url('/old-city.jpg')] bg-cover bg-center md:mx-10">
        {/* light pink layer on top of the photo */}
        <div className="absolute inset-0 bg-[#fdf0f5]/80"></div>

        <div className="relative flex flex-col items-center px-6 py-20 text-center md:py-28">
          <span className="mb-8 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#5e2a56] shadow-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-[#a8c9b0]"></span>
            Old City, Nablus
          </span>

          <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight text-[#5e2a56] md:text-8xl">
            Not sure where to go?
          </h1>
          <p className="max-w-2xl text-lg mt-6 text-[#3d2a3a] md:text-xl">
            Answer three quick questions and we will find the right place in Nablus.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/find-a-place" className="flex items-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-medium text-[#7a4575] shadow-lg hover:bg-[#fff8fb]">
              Get started
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>

            <Link  to="/explore" className="flex items-center gap-2 rounded-full bg-[#fbe6f0] px-8 py-4 text-lg font-medium text-[#3d2a3a] hover:bg-[#f8d9e8]">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M15.5 8.5l-2 5-5 2 2-5z" />
              </svg>
              Surprise me
            </Link>
          </div>

          {/* small bar at the bottom of the hero, change the text to whatever you need */}
          <Link
            to="/explore"
            className="mt-14 flex w-full max-w-2xl items-center justify-between rounded-full bg-white px-8 py-4 text-left text-[#3d2a3a] shadow-md"
          >
            <span>Today’s pick in Nablus</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}