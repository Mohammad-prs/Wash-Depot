import { useState, useEffect } from "react";
import logo from "../assets/logo.png";
import { FiMail, FiPhone, FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.pushState(null, "", "/");
    setMenuOpen(false);
  };

  const navLinks = [
    { label: "Home", href: "#", action: scrollToTop },
    { label: "Services", href: "#services" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Top info bar */}
      <div className="bg-brandBlue text-white text-xs font-medium hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center py-2 px-8">
          <div className="flex items-center gap-6">
            <a href="mailto:admin@washdepotlaundry.ca" className="flex items-center gap-1.5 hover:text-blue-200 transition">
              <FiMail size={13} />
              admin@washdepotlaundry.ca
            </a>
            <a href="tel:9057919274" className="flex items-center gap-1.5 hover:text-blue-200 transition">
              <FiPhone size={13} />
              (905) 791-9274
            </a>
          </div>
          <span className="text-blue-100 tracking-wide">
            ✨ Clean · Fast · Reliable — Visit Wash Depot Today
          </span>
        </div>
      </div>

      {/* Main navbar */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg py-3"
            : "bg-white py-4"
        } px-8`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a href="#" onClick={scrollToTop} className="flex items-center gap-3 group">
            <img src={logo} alt="Wash Depot Logo" className="h-12 w-auto transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col leading-tight">
              <span className="text-2xl font-black tracking-widest text-gray-900 uppercase">Wash Depot</span>
              <span className="text-[10px] font-semibold tracking-[0.2em] text-brandBlue uppercase">Laundry & Dry Cleaning</span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            <ul className="flex gap-8 text-sm font-semibold text-gray-700 tracking-wide uppercase">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={link.action}
                    className="relative group py-1 hover:text-brandBlue transition-colors duration-200"
                  >
                    {link.label}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-brandBlue rounded-full transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="bg-brandBlue text-white text-sm font-bold px-6 py-2.5 rounded-full shadow-md hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              Drop Off Today
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-gray-700 hover:text-brandBlue transition"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-100 pt-4 animate-fadeDown">
            <ul className="flex flex-col gap-4 text-sm font-semibold text-gray-700 uppercase tracking-wide px-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      link.action ? link.action(e) : setMenuOpen(false);
                    }}
                    className="hover:text-brandBlue transition block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-block bg-brandBlue text-white px-6 py-2.5 rounded-full font-bold hover:bg-blue-700 transition"
                >
                  Drop Off Today
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}