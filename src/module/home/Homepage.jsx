import React from "react";
import Choice from "./components/Choice";
import Hero from "./components/Hero";
import FrequentlyAskQuestion from "./components/FrequentlyAskQuestion";
import Feedback from "./components/Feedback";

const Homepage = () => {
  return (
    <>
      <div
        style={{
          backgroundImage: "linear-gradient( #ffffff, #f1f1f1)",
        }}
      >
        <Hero />
        <Choice />
        <FrequentlyAskQuestion />
        <Feedback />
      </div>
    </>
  );
};

export default Homepage;
