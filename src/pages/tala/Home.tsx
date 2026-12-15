import { Link, Navigate } from "react-router-dom";
import HowItWorks from "./HowItWorks";
function Home() {
  if (!localStorage.getItem("token")) {
    return <Navigate to="/login" replace />;
  }
  return (
    <div className=" bg-[#fdf5f8] min-h-screen pb-10">
      <section className="relative mx-4 mt-4 overflow-hidden rounded-[40px] bg-[url('/oldcity.png')] bg-cover bg-center md:mx-10">
        <div className="absolute inset-0"></div>
        <div className="relative flex flex-col items-center px-6 py-20 text-center md:py-28">
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight text-[#5e2a56] md:text-8xl">
            Not sure where to go?
          </h1>
          <p className="max-w-2xl text-lg mt-6 text-[#3d2a3a] md:text-xl">
            Answer three quick questions and we will find the right place in
            Nablus.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/find-a-place"
              className="flex items-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-medium text-[#7a4575] shadow-lg hover:bg-[#fff8fb]"
            >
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
          </div>
        </div>
      </section>
      <HowItWorks />
    </div>
  );
}
export default Home;
