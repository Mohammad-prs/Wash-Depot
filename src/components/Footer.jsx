import logo from "../assets/logo.png";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top grid */}
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Wash Depot Logo" className="h-10 w-auto brightness-200" />
              <div>
                <p className="font-black text-white text-lg tracking-widest uppercase">Wash Depot</p>
                <p className="text-[10px] tracking-widest text-blue-400 uppercase">Laundry & Dry Cleaning</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-500">
              Brampton's go-to laundromat for clean, fresh, and expertly folded clothes since 2010.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-5">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {["Services", "Pricing", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="hover:text-white hover:translate-x-1 transition-all duration-200 inline-block"
                  >
                    → {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-5">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="https://maps.google.com/?q=1785+Queen+St+E+Brampton+ON" className="flex items-start gap-2 hover:text-white transition">
                  <FiMapPin size={14} className="mt-0.5 flex-shrink-0" />
                  1785 Queen St E, Brampton, ON L6T 4S3
                </a>
              </li>
              <li>
                <a href="tel:9057919274" className="flex items-center gap-2 hover:text-white transition">
                  <FiPhone size={14} />
                  (905) 791-9274
                </a>
              </li>
              <li>
                <a href="mailto:admin@washdepotlaundry.ca" className="flex items-center gap-2 hover:text-white transition">
                  <FiMail size={14} />
                  admin@washdepotlaundry.ca
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Wash Depot Laundry. All rights reserved.</p>
          <p className="text-gray-700">Clean · Fast · Friendly</p>
        </div>
      </div>
    </footer>
  );
}