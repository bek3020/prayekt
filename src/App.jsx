import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Speed from "./components/Speed";
import Simple from "./components/Simple";
import Fotter from "./components/Fotter";
import Foooter from "./components/Foooter";

const App = () => {
  return (
    <div className="bg-black">
      <Header />
      <HeroSection />
      <Speed />
      <Simple />
      <Fotter />
      <Foooter />
    </div>
  );
};

export default App;
