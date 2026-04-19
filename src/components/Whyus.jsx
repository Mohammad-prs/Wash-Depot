import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 15, suffix: "+", label: "Years in Business" },
  { value: 5000, suffix: "+", label: "Happy Customers" },
  { value: 7, suffix: " Days", label: "Open Every Week" },
  { value: 98, suffix: "%", label: "Satisfaction Rate" },
];

const reasons = [
  {
    icon: "⚡",
    title: "Fast Turnaround",
    desc: "Same-day and next-day options available for Wash & Fold orders.",
  },
  {
    icon: "🌿",
    title: "Eco-Friendly Products",
    desc: "We use gentle, environmentally-safe detergents on all your garments.",
  },
  {
    icon: "🔒",
    title: "Your Clothes Are Safe",
    desc: "Individually tagged and tracked — your laundry never gets mixed up.",
  },
  {
    icon: "💬",
    title: "Friendly Staff",
    desc: "Real people who care about your clothes as much as you do.",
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

function AnimatedCounter({ value, suffix, inView }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function WhyUs() {
  const [sectionRef, inView] = useInView();

  return (
    <section ref={sectionRef} className="py-24 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block text-xs font-bold tracking-[0.25em] uppercase text-brandBlue bg-blue-50 px-4 py-1.5 rounded-full mb-4">
            Why Wash Depot
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Brampton's Most Trusted Laundry
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Families and businesses have relied on us for over a decade.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`text-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <p className="text-3xl font-black text-brandBlue mb-1">
                <AnimatedCounter value={s.value} suffix={s.suffix} inView={inView} />
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Reason cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className={`p-6 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${200 + i * 100}ms` }}
            >
              <div className="text-3xl mb-3">{r.icon}</div>
              <h3 className="font-extrabold text-gray-900 mb-2">{r.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}