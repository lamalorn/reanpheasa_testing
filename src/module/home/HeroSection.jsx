import React from "react";
import Choice from "./components/Choice";
import Hero from "./components/Hero";
import FrequentlyAskQuestion from "./components/FrequentlyAskQuestion";
import Feedback from "./components/Feedback";

const HeroSection = () => {
  return (
    <>
      <Hero />
      <Choice />
      <FrequentlyAskQuestion />
      <Feedback />
    </>
  );
};

export default HeroSection;
