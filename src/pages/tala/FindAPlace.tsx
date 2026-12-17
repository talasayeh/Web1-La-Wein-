import { useState } from "react";
import { Link } from "react-router-dom";
const moods = [
  "Chill",
  "Social",
  "Romantic",
  "Adventurous",
  "Focused / Study",
  "Curious / Culture",
];

const times = ["1 hour", "2–3 hours", "Half a day", "Full day"];

const budgets = [
  { name: "Low", price: "Up to ₪30", sign: "₪" },
  { name: "Medium", price: "₪30 – ₪80", sign: "₪₪" },
  { name: "High", price: "₪80+", sign: "₪₪₪" },
];

const selectedStyle = "bg-[#7a4575] text-white shadow-md";
const normalStyle = "bg-[#fbeef4] text-[#5b4a58] hover:bg-[#f8e0ec]";

function FindAPlace() {
  const [mood, setMood] = useState("");
  const [time, setTime] = useState("");
  const [budget, setBudget] = useState("");

  return (
    <div className="min-h-screen bg-[#fdf5f8] pb-16">
      <section
        className="relative mx-4 mt-4 overflow-hidden rounded-[40px] bg-cover bg-center md:mx-10"
        style={{ backgroundImage: `url("/oldcity1.png")` }}
      >
        <div className="absolute inset-0"></div>
        <div className="relative px-6 py-12 text-center">
          <h1 className="text-4xl font-semibold text-[#5e2a56] md:text-5xl">
            Tell us how you feel
          </h1>
          <p className="mt-3 text-lg text-[#3d2a3a]">
            Three simple choices to craft your perfect outing in Nablus.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-6 px-4">
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fbeef4] text-sm font-semibold text-[#5e2a56]">
              1
            </span>
            <h2 className="text-2xl font-medium text-[#3d2a3a]">
              What’s your mood?
            </h2>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {moods.map((m) => (
              <button
                key={m}
                onClick={() => setMood(m)}
                className={`rounded-full px-6 py-3 text-base font-medium transition ${
                  mood === m ? selectedStyle : normalStyle
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fbeef4] text-sm font-semibold text-[#5e2a56]">
              2
            </span>
            <h2 className="text-2xl font-medium text-[#3d2a3a]">
              How much time do you have?
            </h2>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {times.map((t) => (
              <button
                key={t}
                onClick={() => setTime(t)}
                className={`rounded-2xl px-4 py-4 text-base font-medium transition ${
                  time === t ? selectedStyle : normalStyle
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fbeef4] text-sm font-semibold text-[#5e2a56]">
              3
            </span>
            <h2 className="text-2xl font-medium text-[#3d2a3a]">
              What’s your budget?
            </h2>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {budgets.map((b) => (
              <button
                key={b.name}
                onClick={() => setBudget(b.name)}
                className={`flex flex-col items-start rounded-2xl px-5 py-5 text-left transition ${
                  budget === b.name ? selectedStyle : normalStyle
                }`}
              >
                <span className="text-xl font-semibold">{b.sign}</span>
                <span className="mt-2 text-base font-medium">{b.name}</span>
                <span className="text-sm opacity-80">{b.price}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex justify-center">
          <Link
            to={`/results?mood=${encodeURIComponent(mood || "Any")}&time=${encodeURIComponent(time || "Any")}&budget=${encodeURIComponent(budget || "Any")}`}
            className="rounded-full bg-[#7a4575] px-10 py-4 text-lg font-medium text-white shadow-lg hover:bg-[#693a65]"
          >
            Find my place →
          </Link>
        </div>
      </div>
    </div>
  );
}
export default FindAPlace;
