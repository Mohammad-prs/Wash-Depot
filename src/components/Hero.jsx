import { useEffect, useState } from "react";
import heroImage from "../assets/laundry-hero.jpg";

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center text-white overflow-hidden">
      {/* Background */}
      <img
        src={heroImage}
        alt="Clean laundromat"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ animation: "slowZoom 12s ease-in-out infinite alternate" }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-brandBlue/80" />

      {/* Content */}
      <div className="relative z-10 w-full px-6 pt-32 pb-16 flex flex-col items-center">
        {/* Now Open pill */}
        <div
          className={`inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-1.5 text-sm font-medium text-blue-100 mb-5 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
          Now Open · Brampton, ON
        </div>

        {/* Trust badge */}
        <div
          className={`inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-2.5 mb-7 transition-all duration-700 delay-100 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="text-left">
            <p className="text-[10px] font-bold uppercase tracking-widest text-blue-200">
              Trusted Since 2010
            </p>
            <p className="text-white font-bold text-sm">5,000+ Happy Customers</p>
          </div>
        </div>

        {/* Headline */}
        <h1
          className={`text-4xl sm:text-6xl md:text-7xl font-black leading-tight mb-5 transition-all duration-700 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Clean Clothes.
          <br />
          <span className="text-blue-300">Fresh Start.</span>
        </h1>

        {/* Subtext */}
        <p
          className={`text-base sm:text-lg text-blue-100 max-w-md mx-auto mb-8 leading-relaxed transition-all duration-700 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Professional laundry, wash & fold, and dry cleaning — all under one roof.
          Drop off today, pick up fresh tomorrow.
        </p>

        {/* CTAs */}
        <div
          className={`flex flex-col sm:flex-row gap-3 w-full max-w-sm mx-auto mb-12 transition-all duration-700 delay-400 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <a
            href="#contact"
            className="flex-1 bg-brandBlue text-white font-bold px-6 py-3.5 rounded-xl text-base shadow-lg hover:bg-blue-500 transition-all duration-200 text-center"
          >
            Drop Off Today
          </a>
          <a
            href="#services"
            className="flex-1 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold px-6 py-3.5 rounded-xl text-base hover:bg-white/20 transition-all duration-200 text-center"
          >
            Our Services
          </a>
        </div>

        {/* Stats */}
        <div
          className={`grid grid-cols-3 gap-4 w-full max-w-sm mx-auto transition-all duration-700 delay-500 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {[
            { value: "$1.50", label: "Per lb Wash & Fold" },
            { value: "7 Days", label: "Open Every Week" },
            { value: "Same Day", label: "Service Available" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="text-lg sm:text-xl font-extrabold text-white leading-tight">
                {stat.value}
              </span>
              <span className="text-[10px] text-blue-200 tracking-wide uppercase mt-0.5 text-center leading-tight">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes slowZoom {
          from { transform: scale(1); }
          to   { transform: scale(1.08); }
        }
      `}</style>
    </section>
  );
}