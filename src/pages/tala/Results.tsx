import { useSearchParams } from "react-router-dom";
import { Link } from "react-router-dom";

const places = [
  {
    id: "al-basha",
    name: "Al-Basha Courtyard & Café",
    area: "Haret Al-Qaryoun, Old City",
    moods: ["Chill", "Romantic"],
    times: ["2–3 hours", "Half a day"],
    budgets: ["Medium"],
    category: "Café & Heritage",
    text: "Quiet stone fountains, jasmine shade, and artisan Arabic coffee in the heart of the Old City.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBrOgM7dy7vhMLfZ7FG1xQTFSFoI3-WC-VGGJmCEzQGcjMYqUua9pa5G8W9B26umQ1A0rl3iLEqo_SALbkH90DBRM6lm3ngRHALbxXbYRe6cKwQ5irShrmtblZcGu4d5gg3oafh0Iak0m3p6SBKWE5041DjEqaKxkAstdnQRDgZz-pzAZYfCFKkpZxmtGMnE5rGZ8fYB9MeCh8uVUgZJRy7eJszMbcApaVwF3GEjZU",
  },
  {
    id: "khan-al-tujjar",
    name: "Bab Al-Saha Walk",
    area: "Old City, Nablus",
    moods: ["Adventurous", "Curious / Culture"],
    times: ["1 hour", "2–3 hours"],
    budgets: ["Low"],
    category: "Walk & Culture",
    text: "A slow walk through stone alleys with small shops and plenty of spots to stop for tea.",
    image: "/babalsaha.jpg",
  },
  {
    id: "khan-al-wakale",
    name: "Khan al-Tujjar Coffee Corner",
    area: "Old City, Nablus",
    moods: ["Chill", "Social"],
    times: ["2–3 hours"],
    budgets: ["Medium", "Low"],
    category: "Café",
    text: "A calm corner near the old khan, good for a long Turkish coffee and a chat.",
    image: "/khan.jpg",
  },
  {
    id: "qahweh-al-manara",
    name: "Antique Cafe",
    area: "old city",
    moods: ["Social", "Romantic"],
    times: ["Half a day", "Full day"],
    budgets: ["Medium", "High"],
    category: "Restaurant",
    text: "A loud rooftop terrace with sweet tea and a view over the city, great for groups.",
    image: "/antique.jpg",
  },
  {
    id: "mount-gerizim",
    name: "Olive Groves Trail",
    area: "Outskirts of Nablus",
    moods: ["Adventurous", "Focused / Study"],
    times: ["Half a day", "Full day"],
    budgets: ["Low"],
    category: "Nature & Walk",
    text: "A long walk through olive groves outside the city, quiet and good for clearing your head.",
    image: "nature.jpg",
  },
  {
    id: "khan-al-wakala-library",
    name: "Old City Library",
    area: "Old City, Nablus",
    moods: ["Focused / Study", "Curious / Culture"],
    times: ["1 hour", "2–3 hours"],
    budgets: ["Low", "Medium"],
    category: "Café & Study",
    text: "A small café next to the public library, calm enough for reading or studying.",
    image: "/library.jpg",
  },
];

function Results() {
  const [searchParams] = useSearchParams();
  const mood = searchParams.get("mood") || "Any";
  const time = searchParams.get("time") || "Any";
  const budget = searchParams.get("budget") || "Any";
  const rankedPlaces = places
    .map((place) => {
      let score = 0;
      if (place.moods.includes(mood)) score++;
      if (place.times.includes(time)) score++;
      if (place.budgets.includes(budget)) score++;
      return { ...place, score };
    })
    .sort((a, b) => b.score - a.score);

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
            className="ml-auto text-[#7a4575] hover:underline"
          >
            Edit
          </Link>
        </div>
        <h1 className="mt-10 text-4xl font-semibold text-[#5e2a56] md:text-5xl">
          Found for your afternoon
        </h1>
        <p className="mt-3 text-lg text-[#3d2a3a]">
          {rankedPlaces.length} places, best matches first.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {rankedPlaces.map((place) => (
            <div
              key={place.id}
              className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm"
            >
              <div
                className="h-48 bg-[#f3d9e6] bg-cover bg-center"
                style={{ backgroundImage: `url('${place.image}')` }}
              ></div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#dff3e6] px-3 py-1 text-sm font-medium text-[#2f6b47]">
                    {place.score}/3 match
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-medium text-[#5e2a56]">
                  {place.name}
                </h2>
                <p className="mt-1 text-sm text-[#5b4a58]">{place.area}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-sm text-[#5b4a58]">
                  <span className="rounded-full bg-[#fbeef4] px-3 py-1">
                    {place.category}
                  </span>
                </div>

                <p className="mt-4 flex-1 text-[#3d2a3a]">{place.text}</p>

                <div className="mt-6">
                  <Link
                    to={`/place/${place.id}`}
                    className="block rounded-full bg-[#7a4575] px-5 py-3 text-center font-medium text-white hover:bg-[#693a65]"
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
export default Results;
