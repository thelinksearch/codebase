import { NavLink, Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/the-link-icon.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const isLight = overHero || open === false ? overHero : false;
  const headerCls = overHero
    ? "bg-transparent"
    : "bg-white/95 backdrop-blur border-b border-gray-100";
  const textCls = overHero ? "text-white" : "text-brand-ink";
  const hoverCls = overHero ? "hover:text-brand-orange" : "hover:text-brand-blue";

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${headerCls}`}>
      <div className="px-6 md:px-12 lg:px-20 mx-auto flex items-center justify-between h-20 md:h-24">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="The Link" className="h-10 md:h-12 w-auto" />
          <span className={`font-extrabold tracking-[0.2em] text-sm ${textCls}`}>
            THE LINK
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8 ml-auto">
          <nav className="flex items-center gap-8">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `uppercase text-[11px] tracking-eyebrow font-semibold transition-colors ${
                    isActive ? "text-brand-orange" : `${textCls} ${hoverCls}`
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <Link to="/contact" className="btn-primary !py-3">
            Start the Conversation
          </Link>
        </div>


        <button
          className={`lg:hidden p-2 ${textCls}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100">
          <div className="container-px py-6 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `py-3 uppercase text-xs tracking-eyebrow font-semibold border-b border-gray-100 ${
                    isActive ? "text-brand-orange" : "text-brand-ink"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn-primary mt-5 justify-center">
              Start the Conversation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
