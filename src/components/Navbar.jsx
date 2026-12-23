import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { FaBars, FaTimes } from "react-icons/fa";
import nomikLogo from "../assets/images/nomik-logo.png";

const links = [
  { name: "About", hash: "/#about" },
  { name: "Services", hash: "/#services" },
  { name: "Projects", route: "/projects" },
  { name: "Team", route: "/meet-us" },
  { name: "Insights", route: "/blog" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const linkClass = ({ isActive }) =>
    `py-2 text-sm font-medium transition-colors ${isActive ? "text-brand" : "text-ink/80 hover:text-brand"}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link to="/" aria-label="Nomik Ltd, home" className="shrink-0">
          <img src={nomikLogo} alt="Nomik Ltd" className="h-14 w-auto object-contain" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {links.map((link) =>
            link.route ? (
              <NavLink key={link.name} to={link.route} className={linkClass}>
                {link.name}
              </NavLink>
            ) : (
              <HashLink key={link.name} smooth to={link.hash} className="py-2 text-sm font-medium text-ink/80 transition-colors hover:text-brand">
                {link.name}
              </HashLink>
            ),
          )}
          <Link to="/contact" className="btn-primary">Start a project</Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 items-center justify-center text-xl text-ink lg:hidden"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-line bg-white lg:hidden">
          <div className="wrap flex flex-col py-4">
            {links.map((link) =>
              link.route ? (
                <NavLink key={link.name} to={link.route} onClick={() => setOpen(false)} className="border-b border-line py-4 text-base font-medium last:border-0">
                  {link.name}
                </NavLink>
              ) : (
                <HashLink key={link.name} smooth to={link.hash} onClick={() => setOpen(false)} className="border-b border-line py-4 text-base font-medium last:border-0">
                  {link.name}
                </HashLink>
              ),
            )}
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary mt-4">Start a project</Link>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
