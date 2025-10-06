import React from "react";
import Hero from "../../components/Hero";
import OurServices from "../../components/OurServices";
import Video from "../../components/Video";
import Brands from "../../components/Brands";
import Testimonials from "../../components/Testimonials";
import Pricing from "../../components/Pricing";
import ContactSection from "../../components/ContactSection";

function Home() {
  return (
    <>
      <Hero />
      <OurServices />
      <Video />
      <Brands />
      <Testimonials />
      <Pricing />
      <ContactSection />
    </>
  );
}

export default Home;
