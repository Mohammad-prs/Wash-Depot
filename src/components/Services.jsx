import { useEffect, useRef, useState } from "react";

const services = [
  {
    icon: "🫧",
    title: "Self-Service Laundry",
    desc: "Clean, modern washers & dryers with quick turnaround cycles. Pay-per-use machines, always available.",
    features: ["High-capacity machines", "Hot & cold settings", "Coin & card payment"],
    color: "from-blue-50 to-blue-100",
    border: "border-blue-200",
    accent: "text-brandBlue",
  },
  {
    icon: "👕",
    title: "Wash & Fold",
    desc: "Drop off your laundry and let us handle the rest. Washed, dried, and neatly folded — ready for pickup.",
    features: ["$1.50 / lb", "48-hour turnaround", "Fragrance-free option"],
    color: "from-sky-50 to-sky-100",
    border: "border-sky-200",
    accent: "text-sky-600",
    featured: true,
  },
  {
    icon: "🧥",
    title: "Dry Cleaning",
    desc: "Professional-grade care for your delicate suits, gowns, and formal wear. We treat them like our own.",
    features: ["Delicate garments", "Expert pressing", "Spot treatment"],
    color: "from-indigo-50 to-indigo-100",
    border: "border-indigo-200",
    accent: "text-indigo-600",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

export default function Services() {
  const [sectionRef, inView] = useInView();

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-24 bg-white px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block text-xs font-bold tracking-[0.25em] uppercase text-brandBlue bg-blue-50 px-4 py-1.5 rounded-full mb-4">
            What We Offer
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Everything you need for fresh, clean clothes — handled with care and expertise.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`relative rounded-3xl border p-8 transition-all duration-700 hover:-translate-y-2 hover:shadow-xl cursor-default group ${s.border} bg-gradient-to-br ${s.color} ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {s.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brandBlue text-white text-xs font-bold px-4 py-1 rounded-full shadow">
                  Most Popular
                </span>
              )}
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className={`text-xl font-extrabold mb-2 ${s.accent}`}>{s.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">{s.desc}</p>
              <ul className="space-y-2">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-4 h-4 rounded-full bg-white border border-current flex items-center justify-center flex-shrink-0">
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1.5 4L3.5 6L6.5 2" stroke="#0074D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}