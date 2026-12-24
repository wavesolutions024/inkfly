import { useEffect } from "react";

import "./App.scss";
import AOS from "aos";
import "aos/dist/aos.css";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/home/Home";
import Footer from "./components/footer/Footer";
import About from "./pages/about/About";
import Contact from "./pages/contact/Contact";
import OurWork from "./pages/our-work/OurWork";
import Blog from "./pages/blog/Blog";
import PriceCalculator from "./pages/price-calculator/PriceCalculator";
import FloatingContact from "./components/floating-contact/FloatingContact";
import BestTattooShopWakad from "./pages/best-tattoo-shop-wakad/BestTattooShopWakad";
import BestTattooStudioWakad from "./pages/best-tattoo-studio-wakad/BestTattooStudioWakad";
import TattooShopNearHinjewadi from "./pages/tattoo-shop-near-hinjewadi/TattooShopNearHinjewadi";
import TattooShopNearMe from "./pages/tattoo-shop-near-me/TattooShopNearMe";
import Aftercare from "./pages/aftercare/Aftercare";
import BodyPiercing from "./pages/body-piercing/BodyPiercing";

const AOSInitializer = () => {
  const { pathname } = useLocation();

  useEffect(() => {

  window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
      "gtm.start": new Date().getTime(),
      event: "gtm.js",
    });

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=GTM-5QGL55F6";

    document.head.appendChild(script);




    
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
      disable: () =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  useEffect(() => {
    AOS.refreshHard();
  }, [pathname]);

  return null;
};

function App() {
  return (
    <>
      <BrowserRouter>
        <AOSInitializer />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/our-work" element={<OurWork />} />
          <Route path="/price-calculator" element={<PriceCalculator />} />
          <Route
            path="/best-tattoo-shop-wakad"
            element={<BestTattooShopWakad />}
          />
          <Route
            path="/best-tattoo-studio-wakad"
            element={<BestTattooStudioWakad />}
          />
          <Route
            path="/tattoo-shop-near-hinjewadi"
            element={<TattooShopNearHinjewadi />}
          />
          <Route path="/tattoo-shop-near-me" element={<TattooShopNearMe />} />
          <Route path="/aftercare" element={<Aftercare />} />
          <Route path="/body-piercing" element={<BodyPiercing />} />
          <Route path="/blogs" element={<Blog />} />
          <Route path="/blogs/:slug" element={<Blog />} />
        </Routes>
        <Footer />
        <FloatingContact />
      </BrowserRouter>
    </>
  );
}

export default App;
