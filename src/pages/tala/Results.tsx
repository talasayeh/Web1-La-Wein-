import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
const places = [
  {
    id: 1,
    name: "Al-Basha Courtyard & Café",
    area: "Haret Al-Qaryoun, Old City",
    rating: "4.9",
    category: "Café & Heritage",
    time: "2 hours",
    price: "Medium",
    text: "Quiet stone fountains, jasmine shade, and artisan Arabic coffee in the heart of the Old City.",
    image: "",
  },
  {
    id: 2,
    name: "Bab Al-Saha Walk",
    area: "Old City, Nablus",
    rating: "4.7",
    category: "Walk & Culture",
    time: "1 hour",
    price: "Low",
    text: "A slow walk through stone alleys with small shops and plenty of spots to stop for tea.",
    image: "",
  },
  {
    id: 3,
    name: "Khan al-Tujjar Coffee Corner",
    area: "Old City, Nablus",
    rating: "4.6",
    category: "Café",
    time: "2–3 hours",
    price: "Medium",
    text: "A calm corner near the old khan, good for a long Turkish coffee and a chat.",
    image: "",
  },
];

export default function Results() {
  const { state } = useLocation();
  const mood = state?.mood || "Any";
  const time = state?.time || "Any";
  const budget = state?.budget || "Any";

  const [saved, setSaved] = useState<number[]>([]);
  function toggleSave(id: number) {
    if (saved.includes(id)) {
      setSaved(saved.filter((s) => s !== id));
    } else {
      setSaved([...saved, id]);
    }
  }

  return (
    <div className="min-h-screen bg-[#fdf5f8] pb-16">
      <div className="mx-auto max-w-6xl px-4 pt-6 md:px-10">
        <div className="flex flex-wrap items-center gap-3 rounded-3xl bg-white px-6 py-4 shadow-sm">
          <span className="text-xs font-semibold tracking-wider text-[#3d2a3a]">
            YOUR VIBE
          </span>
          <span className="rounded-full bg-[#fbeef4] px-4 py-2 text-[#5b4a58]">
            Mood: {mood}
          </span>
          <span className="rounded-full bg-[#fbeef4] px-4 py-2 text-[#5b4a58]">
            Time: {time}
          </span>
          <span className="rounded-full bg-[#fbeef4] px-4 py-2 text-[#5b4a58]">
            Budget: {budget}
          </span>
          <Link
            to="/find-a-place"
            state={{ mood, time, budget }}
            className="bg-"
          >
            Edit
          </Link>
        </div>

        <h1 className="mt-10 text-4xl font-semibold text-[#5e2a56] md:text-5xl">
          Found for your afternoon
        </h1>
        <p className="mt-3 text-lg text-[#3d2a3a]">
          {places.length} places that match your vibe.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {places.map((place) => (
            <div
              key={place.id}
              className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm"
            >
              <div
                className="h-48 bg-[#f3d9e6] bg-cover bg-center"
                style={{ backgroundImage: `url('${place.image}')` }}
              ></div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="mt-4 text-xl font-medium text-[#5e2a56]">
                  {place.name}
                </h2>
                <p className="mt-1 text-sm text-[#5b4a58]">{place.area}</p>

                <div className="mt-4 flex flex-wrap gap-2 text-sm text-[#5b4a58]">
                  <span className="rounded-full bg-[#fbeef4] px-3 py-1">
                    {place.category}
                  </span>
                  <span className="rounded-full bg-[#fbeef4] px-3 py-1">
                    {place.time}
                  </span>
                  <span className="rounded-full bg-[#fbeef4] px-3 py-1">
                    {place.price}
                  </span>
                </div>

                <p className="mt-4 flex-1 text-[#3d2a3a]">{place.text}</p>

                <div className="mt-6 flex gap-3">
                  <Link
                    to={`/place/${place.id}`}
                    className="flex-1 rounded-full bg-[#7a4575] px-5 py-3 text-center font-medium text-white hover:bg-[#693a65]"
                  >
                    View details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
