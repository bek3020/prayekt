import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Logo from "../assets/svg/logo.svg";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-gray-800 border-b border-green-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <a href="/">
              <img src={Logo} alt="logo" className="h-8 w-auto" />
            </a>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            <a
              className="font-medium text-white text-sm uppercase hover:text-green-500 transition duration-150"
              href="#"
            >
              Features
            </a>
            <a
              className="font-medium text-white text-sm uppercase hover:text-green-500 transition duration-150"
              href="#"
            >
              Pricing
            </a>
          </nav>
          <div className="hidden lg:block">
            <button className="w-[128px] h-[36px] bg-green-600 hover:bg-green-700 rounded-md text-white text-sm font-medium transition duration-150">
              Get Started
            </button>
          </div>

          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              className="text-white hover:text-green-500 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? (
                <FaTimes className="h-6 w-6" />
              ) : (
                <FaBars className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`${
          isMenuOpen ? "block" : "hidden"
        } lg:hidden transition-all duration-300 ease-in-out`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-700">
          <a
            href="#"
            className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-green-500 hover:text-gray-800"
          >
            Features
          </a>
          <a
            href="#"
            className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-green-500 hover:text-gray-800"
          >
            Pricing
          </a>
          <div className="pt-4 px-3">
            <button className="w-full py-2 bg-green-600 hover:bg-green-700 rounded-md text-white text-base font-medium transition duration-150">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
