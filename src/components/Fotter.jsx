import React from "react";

const Fotter = () => {
  return (
    <div>
      <section className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-2"
            style={{ color: "#50b848" }}
          >
            <span className="mr-2">
              <i className="fas fa-seedling"></i>
            </span>
            Monthly Maintenance Fees
          </h1>
          <p className="text-gray-400 text-lg">
            Keep your bot stable, fast, and connected
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 justify-center mb-16">
          <div
            className="flex-1 max-w-lg lg:max-w-none p-6 rounded-2xl border border-[#50b848] shadow-lg"
            style={{
              backgroundImage:
                "linear-gradient(145deg, rgba(80, 184, 72, 0.1), rgba(0, 0, 0, 0.5))",
              backdropFilter: "blur(10px)",
            }}
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="text-2xl w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-[#50b848] to-[#2a7a2a] text-white">
                <i className="fas fa-server"></i>
              </div>
              <h2 className="text-xl font-bold text-gray-200">
                Server Hosting
              </h2>
            </div>

            <p className="text-sm text-gray-400 mb-4">
              Keeps your bot online 24/7 on a private, fast server
            </p>

            <div className="text-3xl sm:text-4xl font-extrabold mt-6">
              <span className="text-[#80ff7d]">$5.99</span>
              <span className="text-gray-400 text-base font-normal">
                / month
              </span>
            </div>
          </div>

          <div
            className="flex-1 max-w-lg lg:max-w-none p-6 rounded-2xl border border-[#50b848] shadow-lg"
            style={{
              backgroundImage:
                "linear-gradient(145deg, rgba(80, 184, 72, 0.1), rgba(0, 0, 0, 0.5))",
              backdropFilter: "blur(10px)",
            }}
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="text-2xl w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-[#50b848] to-[#2a7a2a] text-white">
                <i className="fas fa-bolt"></i>
              </div>
              <h2 className="text-xl font-bold text-gray-200">API Access</h2>
            </div>

            <p className="text-sm text-gray-400 mb-4">
              Powers your bot's downloader & media features
            </p>

            <div className="text-3xl sm:text-4xl font-extrabold mt-6">
              <span className="text-[#80ff7d]">$19.90</span>
              <span className="text-gray-400 text-base font-normal">
                / month
              </span>
            </div>
          </div>
        </div>

        <div
          className="max-w-4xl mx-auto p-6 rounded-2xl border border-gray-700 shadow-xl"
          style={{
            backgroundColor: "#101510",
            backdropFilter: "blur(10px)",
          }}
        >
          <h2 className="text-xl font-bold mb-4 flex items-center text-gray-200">
            <span className="mr-3 text-pink-400 text-2xl">
              <i className="fas fa-brain"></i>
            </span>
            Good to Know
          </h2>

          <ul className="space-y-3 text-gray-400">
            <li className="flex items-start">
              <span className="text-[#50b848] mr-3 mt-0.5">&rarr;</span>
              <span>One-time payment covers your bot setup and delivery.</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#50b848] mr-3 mt-0.5">&rarr;</span>
              <span>
                Monthly fees keep your bot stable, fast, and connected.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-[#50b848] mr-3 mt-0.5">&rarr;</span>
              <span>
                Secure payments via
                <a href="#" className="text-[#80ff7d] hover:underline">
                  akhmadsave.com
                </a>
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-[#50b848] mr-3 mt-0.5">&rarr;</span>
              <span>
                24/7 support on Telegram:
                <a
                  href="https://t.me/akhmadjonovCEO"
                  className="text-[#80ff7d] hover:underline"
                >
                  @akhmadjonovCEO
                  <i className="fas fa-heart text-red-500 text-xs ml-1"></i>
                </a>
              </span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Fotter;
