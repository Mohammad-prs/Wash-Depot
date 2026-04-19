import { useEffect, useState } from "react";
import heroImage from "../assets/laundry-hero.jpg";

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
      {/* Background */}
      <img
        src={heroImage}
        alt="Clean laundromat"
        className="absolute inset-0 w-full h-full object-cover scale-105"
        style={{ animation: "slowZoom 12s ease-in-out infinite alternate" }}
      />

      {/* Dark + blue gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-brandBlue/80" />

      {/* Animated floating badge */}
      <div
        className={`absolute top-36 right-8 md:right-20 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 text-left transition-all duration-700 delay-500 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">Trusted Since 2010</p>
        <p className="text-white font-bold text-sm mt-0.5">5,000+ Happy Customers</p>
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 max-w-4xl mx-auto">
        {/* Pill label */}
        <div
          className={`inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-1.5 text-sm font-medium text-blue-100 mb-6 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Now Open · Brampton, ON
        </div>

        <h1
          className={`text-5xl md:text-7xl font-black leading-tight mb-5 transition-all duration-700 delay-150 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Clean Clothes.
          <br />
          <span className="text-blue-300">Fresh Start.</span>
        </h1>

        <p
          className={`text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Professional laundry, wash & fold, and dry cleaning — all under one roof.
          Drop off today, pick up fresh tomorrow.
        </p>

        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 delay-500 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <a
            href="#contact"
            className="bg-brandBlue text-white font-bold px-8 py-4 rounded-full text-lg shadow-xl hover:bg-blue-500 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-200"
          >
            Drop Off Today
          </a>
          <a
            href="#services"
            className="bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold px-8 py-4 rounded-full text-lg hover:bg-white/20 hover:-translate-y-1 transition-all duration-200"
          >
            See Our Services
          </a>
        </div>

        {/* Trust stats */}
        <div
          className={`flex flex-wrap justify-center gap-8 mt-14 text-center transition-all duration-700 delay-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {[
            { value: "$1.25", label: "Per lb Wash & Fold" },
            { value: "7 Days", label: "A Week, Open Daily" },
            { value: "Same Day", label: "Service Available" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="text-2xl font-extrabold text-white">{stat.value}</span>
              <span className="text-xs text-blue-200 tracking-wide uppercase mt-0.5">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50 text-xs tracking-widest uppercase">
        <span>Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/50 to-transparent animate-bounce" />
      </div>

      <style>{`
        @keyframes slowZoom {
          from { transform: scale(1.05); }
          to { transform: scale(1.12); }
        }
      `}</style>
    </section>
  );
}