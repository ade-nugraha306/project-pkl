import React, { useState } from "react";
import logo from "../assets/logo-kominfo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <nav className="bg-white shadow-md fixed w-full top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-3 text-xl font-bold text-blue-700">
            <img src={logo} alt="kominfo" className="w-55 md:w-65 h-auto" />
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
          <ul className="hidden md:flex space-x-6 text-gray-700">
            <li className="flex items-center space-x-2">
              <i className="fa-solid fa-house"></i>
              <a href="#" className="hover:text-blue-700">
                Beranda
              </a>
            </li>
            <li className="flex items-center space-x-2">
              <i className="fa-solid fa-user"></i>
              <a
                href="https://diskominfo.kutaitimurkab.go.id/beranda"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-700"
              >
                Profile
              </a>
            </li>
            <li className="flex items-center space-x-2">
              <i className="fa-solid fa-newspaper"></i>
              <a href="#beritaSection" className="hover:text-blue-700">
                Berita
              </a>
            </li>
            <li className="flex items-center space-x-2">
              <i className="fa-solid fa-headset"></i>
              <a href="#footerSection" className="hover:text-blue-700">
                Call Center
              </a>
            </li>
          </ul>
        </div>
        {isOpen && (
          <div className="md:hidden bg-white pb-4 shadow-lg">
            <ul className="flex flex-col space-y-4 text-gray-700 px-6 py-3">
              <li className="flex items-center py-2">
                <i className="fa-solid fa-house w-6 text-center"></i>
                <a href="#" className="hover:text-blue-700 ml-3 block w-full">
                  Beranda
                </a>
              </li>
              <li className="flex items-center py-2">
                <i className="fa-solid fa-user w-6 text-center"></i>
                <a
                  href="https://diskominfo.kutaitimurkab.go.id/beranda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-700 ml-3 block w-full"
                >
                  Profile
                </a>
              </li>
              <li className="flex items-center py-2">
                <i className="fa-solid fa-newspaper w-6 text-center"></i>
                <a
                  href="#beritaSection"
                  className="hover:text-blue-700 ml-3 block w-full"
                >
                  Berita
                </a>
              </li>
              <li className="flex items-center py-2">
                <i className="fa-solid fa-headset w-6 text-center"></i>
                <a
                  href="#footerSection"
                  className="hover:text-blue-700 ml-3 block w-full"
                >
                  Call Center
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </>
  );
}
