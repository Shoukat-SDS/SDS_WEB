import React from "react";
import PageHeader from "../../components/PageHeader";
import AboutOne from "../../components/AboutOne";
import AboutTwo from "../../components/AboutTwo";

const About = () => {
  return (
    <>
      <PageHeader pageTitle="About Page" description="Passionate about creating digital experiences that help brands grow and connect." />

      <AboutOne />
      <AboutTwo />
    </>
  );
};

export default About;
