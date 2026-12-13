"use client";

import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Focus from "./components/Focus";
import AboutUs from "./components/AboutUs";
import Leadership from "./components/Leadership";
import Banner from "./components/Banner";
import ValueCreation from "./components/ValueCreation";
import ClimateTransition from "./components/ClimateTransition";
import PortfolioImpact from "./components/PortfolioImpact";
import WhyUs from "./components/WhyUs";
import Insights from "./components/Insights";
import Social from "./components/Social";
import Footer from "./components/Footer";

export default function Home() {
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, "", "/");
    }
  }, []);

  return (
    <main className="position-relative">
      <Navbar />
      <Hero />
      <Focus />
      <AboutUs />
      <Leadership />
      <Banner />
      <ValueCreation />
      <ClimateTransition />
      <PortfolioImpact />
      <WhyUs />
      <Insights />
      <Social />
      <Footer />
    </main>
  );
}
