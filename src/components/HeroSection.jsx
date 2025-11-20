import React from "react";

const StatItem = ({ count, label }) => (
  <div className="flex flex-col items-center min-w-[150px] p-4">
    <div className="text-4xl font-bold text-green-400 mb-1">{count}</div>
    <div className="text-sm text-gray-400 uppercase tracking-widest">
      {label}
    </div>
  </div>
);

const HeroSection = () => {
  return (
    <div className="bg-black text-white min-h-screen flex flex-col items-center pt-20 pb-16 px-4">
      <div className="text-sm text-green-500 font-mono mb-8">
        &gt; SYSTEM.ONLINE
      </div>

      <h1 className="text-7xl md:text-8xl font-extrabold leading-none text-center mb-6 max-w-4xl">
        BOTS THAT <br />
        <span
          className="text-green-400"
          style={{ textShadow: "0 0 15px rgba(52, 211, 153, 0.7)" }}
        >
          WORK & EARN
        </span>
      </h1>
      <p className="text-lg text-gray-300 text-center mb-10 max-w-2xl">
        We turn ideas into Telegram bots – downloaders, music bots, whatever you
        need. Built fast, online 24/7. You pay once for setup and a small
        monthly fee. We handle the rest. Simple, secure, made with love.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mb-20">
        <button
          className="bg-green-500 text-black font-semibold py-4 px-8 rounded-md 
                     hover:bg-green-400 transition duration-300 shadow-lg 
                     shadow-green-500/50 flex items-center justify-center"
        >
          START BUILDING →
        </button>
        <button
          className="bg-transparent text-white font-semibold py-4 px-8 rounded-md 
                     border border-gray-600 hover:border-white transition duration-300 flex items-center justify-center"
        >
          VIEW TEMPLATES
        </button>
      </div>
      <div className="w-full max-w-4xl pt-8  flex-wrap flex justify-around">
        <StatItem count="50K+" label="ACTIVE BOTS" />
        <StatItem count="99%" label="UPTIME" />
        <StatItem count="24/7" label="SUPPORT" />
      </div>
    </div>
  );
};

export default HeroSection;
