import React from "react";

const Foooter = () => {
  return (
    <div>
      <footer className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-12 border-b border-gray-800 pb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <i
                  className="fas fa-robot text-2xl"
                  style={{ color: "#00e071" }}
                ></i>
                <span className="text-xl font-bold tracking-wider">
                  AKHMADS EARN
                </span>
              </div>

              <p className="text-gray-400 text-sm mb-6 max-w-xs">
                The next-generation Telegram bot automation platform. Build,
                deploy, scale.
              </p>

              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition"
                >
                  <i className="fab fa-twitter text-lg"></i>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition"
                >
                  <i className="fab fa-telegram-plane text-lg"></i>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition"
                >
                  <i className="fab fa-github text-lg"></i>
                </a>
              </div>
            </div>

            <div className="col-span-1">
              <h4 className="text-sm font-semibold mb-4 text-gray-200 uppercase tracking-widest">
                PRODUCT
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Templates
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition"
                  >
                    API Docs
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Changelog
                  </a>
                </li>
              </ul>
            </div>

            {/* 3-Ustun: COMPANY */}
            <div className="col-span-1">
              <h4 className="text-sm font-semibold mb-4 text-gray-200 uppercase tracking-widest">
                COMPANY
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Support
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="bg-gradient-to-r from-[#17332e] to-black rounded-xl p-8 my-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6"
            style={{
              backgroundImage:
                "linear-gradient(to right, #10211a 0%, #08120e 100%)",
            }}
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Ready to automate?
              </h3>
              <p className="text-gray-400">
                Join thousands of bot builders. Start your free trial today.
              </p>
            </div>

            <button
              className="py-3 px-8 text-black font-bold rounded-lg shadow-lg whitespace-nowrap w-full md:w-auto hover:opacity-90 transition"
              style={{
                backgroundColor: "#00e071",
                boxShadow: "0 4px 15px rgba(0, 224, 113, 0.4)",
              }}
            >
              START FREE TRIAL
            </button>
          </div>
          <div className="py-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
            <p className="mb-2 sm:mb-0">
              &copy; 2025 Akhmads Earn. All rights reserved.
            </p>

            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition">
                Terms of Service
              </a>
              <a href="#" className="hover:text-white transition">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Foooter;
