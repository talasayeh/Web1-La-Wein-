import { Link } from "react-router-dom";
function Footer() {
  const links = [
    { id: 1, label: "Home", path: "/", isActive: true },
    { id: 2, label: "Find a Place", path: "/find-a-place", isActive: false },
    { id: 3, label: "Explore", path: "/explore", isActive: false },
    { id: 4, label: "About", path: "/about", isActive: false },
  ];
  return (
    <footer className="bg-[#ffecf6] px-6 py-10 text-[#5b4656] md:px-14">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xl">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-semibold text-[#6b2d5c]">La Wein?</h2>
          </div>
          <p className="mt-2 text-lg leading-relaxed">
            La Wein? — Helping you discover quiet corners, lively tables, and
            timeless heritage across Nablus Old City & beyond.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-7 gap-y-2 text-lg">
          {links.map((link) => (
            <Link
              key={link.id}
              to={link.path}
              className={
                link.isActive ? "text-[#7b4b73]" : "hover:text-[#6b2d5c]"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mt-8 flex flex-col gap-3 text-sm md:flex-row md:items-center md:justify-between">
        <p>
          © 2026 La Wein? All rights reserved. Crafted for the stones, aromas,
          and stories of Jabal An-Nar.
        </p>
      </div>
    </footer>
  );
}
export default Footer;
