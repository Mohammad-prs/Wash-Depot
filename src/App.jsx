import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyUs from "./components/Whyus.jsx";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import PreFooter from "./components/PreFooter";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-sans bg-white text-gray-800">
      <Navbar />
      <Hero />
      <Services />
      <WhyUs />
      <Pricing />
      <Contact />
      <PreFooter />
      <Footer />
    </div>
  );
}