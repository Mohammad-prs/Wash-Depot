export default function PreFooter() {
  return (
    <section className="relative bg-brandBlue overflow-hidden py-20 px-6 text-center text-white">
      {/* Decorative circles */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/5 rounded-full" />
      <div className="absolute -bottom-24 -right-16 w-96 h-96 bg-white/5 rounded-full" />
      <div className="absolute top-10 right-1/4 w-20 h-20 bg-white/5 rounded-full" />

      {/* Bubbles pattern */}
      <div className="absolute inset-0 opacity-5 bg-[url('/bubbles-bg.png')] bg-cover bg-center" />

      <div className="relative z-10 max-w-3xl mx-auto">
        <span className="inline-block text-xs font-bold tracking-[0.25em] uppercase bg-white/15 px-4 py-1.5 rounded-full mb-5 text-blue-100">
          Ready to Get Started?
        </span>
        <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
          Fresh Clothes Are Just
          <br />
          <span className="text-yellow-300">One Drop-Off Away.</span>
        </h2>
        <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
          Walk in any day of the week. Our team is ready to take care of your laundry so you don't have to.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="bg-white text-brandBlue font-black px-8 py-4 rounded-full text-lg hover:bg-blue-50 hover:-translate-y-0.5 shadow-lg transition-all duration-200"
          >
            Find Us on the Map
          </a>
          <a
            href="tel:9057919274"
            className="bg-yellow-400 text-yellow-900 font-black px-8 py-4 rounded-full text-lg hover:bg-yellow-300 hover:-translate-y-0.5 shadow-lg transition-all duration-200"
          >
            📞 (905) 791-9274
          </a>
        </div>
      </div>
    </section>
  );
}