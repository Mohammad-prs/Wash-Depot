import { useEffect, useRef, useState } from "react";

const plans = [
  {
    name: "Self Service",
    price: "From $3.00",
    unit: "per wash",
    desc: "Use our state-of-the-art machines at your own pace. Coin & card accepted.",
    features: ["Modern washers & dryers", "All load sizes available", "In-store attendant"],
    cta: "Learn More",
    href: "#contact",
    highlight: false,
  },
  {
    name: "Wash & Fold",
    price: "$1.25",
    unit: "per lb",
    desc: "Our most popular service — we wash, dry, and fold everything perfectly.",
    features: ["Drop-off & pick-up", "48-hour turnaround", "Neatly folded & bagged", "Scent-free option"],
    cta: "Drop Off Today",
    href: "#contact",
    highlight: true,
  },
  {
    name: "Dry Cleaning",
    price: "Custom",
    unit: "pricing",
    desc: "Tailored pricing for your delicate and specialty garments.",
    features: ["Suits & formal wear", "Dresses & gowns", "Spot treatment", "Expert pressing"],
    cta: "Get a Quote",
    href: "#contact",
    highlight: false,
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

export default function Pricing() {
  const [sectionRef, inView] = useInView();

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="py-24 bg-gray-50 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block text-xs font-bold tracking-[0.25em] uppercase text-brandBlue bg-blue-50 px-4 py-1.5 rounded-full mb-4">
            Simple Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Transparent & Fair
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            No hidden fees. No surprises. Just clean clothes at honest prices.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl p-8 transition-all duration-700 ${
                plan.highlight
                  ? "bg-brandBlue text-white shadow-2xl shadow-blue-300/40 scale-105 z-10"
                  : "bg-white border border-gray-200 text-gray-800 hover:shadow-lg"
              } ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-black px-4 py-1 rounded-full shadow">
                  Best Value
                </span>
              )}

              <p className={`text-sm font-bold uppercase tracking-widest mb-3 ${plan.highlight ? "text-blue-200" : "text-brandBlue"}`}>
                {plan.name}
              </p>
              <div className="flex items-baseline gap-1 mb-1">
                <span className={`text-4xl font-black ${plan.highlight ? "text-white" : "text-gray-900"}`}>
                  {plan.price}
                </span>
              </div>
              <p className={`text-sm mb-4 ${plan.highlight ? "text-blue-200" : "text-gray-400"}`}>{plan.unit}</p>
              <p className={`text-sm leading-relaxed mb-6 ${plan.highlight ? "text-blue-100" : "text-gray-500"}`}>
                {plan.desc}
              </p>

              <ul className="space-y-2.5 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="7" fill={plan.highlight ? "rgba(255,255,255,0.2)" : "#EFF6FF"} />
                      <path d="M5 8.5L7 10.5L11 6" stroke={plan.highlight ? "white" : "#0074D9"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className={plan.highlight ? "text-blue-100" : "text-gray-600"}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={plan.href}
                className={`block text-center font-bold py-3 rounded-2xl transition-all duration-200 ${
                  plan.highlight
                    ? "bg-white text-brandBlue hover:bg-blue-50"
                    : "bg-brandBlue text-white hover:bg-blue-700"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}