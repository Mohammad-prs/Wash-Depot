import { useEffect, useRef, useState } from "react";
import { FiMapPin, FiPhone, FiClock, FiMail } from "react-icons/fi";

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

const info = [
  {
    icon: <FiMapPin size={20} />,
    label: "Address",
    lines: ["1785 Queen St E", "Brampton, ON L6T 4S3"],
    href: "https://maps.google.com/?q=1785+Queen+St+E+Brampton+ON",
    linkText: "Get Directions →",
  },
  {
    icon: <FiPhone size={20} />,
    label: "Phone",
    lines: ["(905) 791-9274"],
    href: "tel:9057919274",
    linkText: "Call Now →",
  },
  {
    icon: <FiMail size={20} />,
    label: "Email",
    lines: ["admin@washdepotlaundry.ca"],
    href: "mailto:admin@washdepotlaundry.ca",
    linkText: "Send Email →",
  },
  {
    icon: <FiClock size={20} />,
    label: "Hours",
    lines: ["Mon–Fri: 8:00 AM – 8:00 PM", "Sat–Sun: 7:00 AM – 8:00 PM"],
  },
];

export default function Contact() {
  const [sectionRef, inView] = useInView();

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 bg-gray-50 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block text-xs font-bold tracking-[0.25em] uppercase text-brandBlue bg-blue-50 px-4 py-1.5 rounded-full mb-4">
            Find Us
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Visit Wash Depot
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Conveniently located in Brampton. Walk in anytime — no appointment needed.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Info cards */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-5 transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            {info.map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-md hover:border-blue-200 transition-all duration-200"
              >
                <div className="flex items-center gap-2 text-brandBlue mb-3">
                  {item.icon}
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-400">{item.label}</span>
                </div>
                {item.lines.map((line) => (
                  <p key={line} className="text-gray-800 font-semibold text-sm leading-snug">
                    {line}
                  </p>
                ))}
                {item.href && (
                  <a
                    href={item.href}
                    className="inline-block mt-3 text-xs font-bold text-brandBlue hover:underline"
                  >
                    {item.linkText}
                  </a>
                )}
              </div>
            ))}

            {/* CTA button */}
            <div className="sm:col-span-2">
              <a
                href="tel:9057919274"
                className="flex items-center justify-center gap-3 w-full bg-brandBlue text-white font-black text-lg py-4 rounded-2xl shadow-lg hover:bg-blue-700 hover:shadow-blue-300/40 hover:-translate-y-0.5 transition-all duration-200"
              >
                <FiPhone size={20} />
                Call Us: (905) 791-9274
              </a>
            </div>
          </div>

          {/* Map */}
          <div
            className={`rounded-3xl overflow-hidden shadow-xl border border-gray-200 h-80 md:h-full min-h-[340px] transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          >
            <iframe
              title="Wash Depot Location"
              src="https://maps.google.com/maps?q=1785+Queen+St+E,+Brampton,+ON+L6T+4S3&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "340px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}