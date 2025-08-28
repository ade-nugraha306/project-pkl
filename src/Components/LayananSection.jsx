import React, {useState} from 'react'
import { ChevronDownIcon } from "@heroicons/react/24/solid";

export default function LayananSection() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const layananLinks = [
    {
      name: "Tata cara permohonan informasi",
      url: "https://diskominfo.kutaitimurkab.go.id/layanan/tata-cara-permohonan-informasi",
    },
    {
      name: "Tata cara pengajuan keberatan",
      url: "https://diskominfo.kutaitimurkab.go.id/layanan/tata-cara-pengajuan-keberatan",
    },
    {
      name: "Tata cara penyelesaian sengketa informasi",
      url: "https://diskominfo.kutaitimurkab.go.id/layanan/tata-cara-penyelesaian-sengketa-informasi",
    },
  ];
  
  return (
    <div className="relative">
      {/* Card Layanan - dibuat sama tinggi dengan card lainnya */}
      <div className="group overflow-hidden bg-white rounded-lg sm:rounded-xl shadow-sm sm:shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-yellow-400 h-full">
        <button
          className="w-full text-center p-4 sm:p-6 flex flex-col items-center h-full"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-yellow-100 rounded-full flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-yellow-200 transition-colors duration-300">
            <i className="fas fa-headset text-yellow-600 text-xl sm:text-2xl"></i>
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-1 sm:mb-2">
            Layanan Informasi
          </h3>
          <p className="text-gray-600 text-xs sm:text-sm">
            Akses berbagai layanan informasi publik
          </p>
          <div className="mt-auto">
            <ChevronDownIcon
              className={`w-4 h-4 sm:w-5 sm:h-5 text-gray-400 transition-transform duration-200 ${
                dropdownOpen ? "transform rotate-180" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Dropdown - diposisikan absolute di luar grid flow */}
      {dropdownOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 w-full bg-white border border-gray-200 rounded-lg sm:rounded-xl shadow-md sm:shadow-lg z-20 animate-fadeIn">
          {layananLinks.map((item, index) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`block px-4 py-2 sm:px-6 sm:py-4 hover:bg-gray-50 transition-colors duration-150 ${
                index !== layananLinks.length - 1
                  ? "border-b border-gray-100"
                  : ""
              }`}
            >
              <div className="flex items-center">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-50 rounded-full flex items-center justify-center mr-2 sm:mr-3">
                  <i className="fas fa-file-alt text-blue-500 text-xs sm:text-sm"></i>
                </div>
                <span className="text-sm sm:text-base text-gray-700">
                  {item.name}
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}