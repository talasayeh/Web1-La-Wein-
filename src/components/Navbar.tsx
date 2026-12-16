import { Link } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import useAuth from "../hooks/useAuth";
const links = [
  { name: "Find a place", to: "/find-a-place" },
  { name: "Explore", to: "/explore" },
  { name: "Saved", to: "/saved" },
  { name: "About", to: "/about" },
];
function Navbar() {
  const { user } = useAuth();
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between bg-white/70 px-6 py-4 backdrop-blur md:px-10">
      <Link to="/" className="text-xl font-semibold text-[#5e2a56]">
        La Wein?
      </Link>
      <ul className="hidden gap-8 rounded-full bg-[#fbeef4] px-8 py-4 text-lg text-[#5b4a58] md:flex">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className="hover:text-[#5e2a56]">
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3">
        <Link
          to="/find-a-place"
          className="hidden rounded-full bg-[#7a4575] px-6 py-3 text-lg font-medium text-white shadow-lg hover:bg-[#693a65] sm:block"
        >
          Find my place
        </Link>
        {user ? (
          <button
            onClick={() => signOut(auth)}
            className="rounded-full bg-[#5e2a56] px-5 py-3 text-white hover:bg-[#7a4575]"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            aria-label="Profile"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#5e2a56] text-white hover:bg-[#7a4575]"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
            </svg>
          </Link>
        )}
      </div>
    </nav>
  );
}
export default Navbar;
