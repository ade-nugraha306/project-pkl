import React from "react";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import LayananSection from "./LayananSection";

export default function PortalSection() {
  // const [dropdownOpen, setDropdownOpen] = useState(false);
  // const layananLinks = [
  //   {
  //     name: "Tata cara permohonan informasi",
  //     url: "https://diskominfo.kutaitimurkab.go.id/layanan/tata-cara-permohonan-informasi",
  //   },
  //   {
  //     name: "Tata cara pengajuan keberatan",
  //     url: "https://diskominfo.kutaitimurkab.go.id/layanan/tata-cara-pengajuan-keberatan",
  //   },
  //   {
  //     name: "Tata cara penyelesaian sengketa informasi",
  //     url: "https://diskominfo.kutaitimurkab.go.id/layanan/tata-cara-penyelesaian-sengketa-informasi",
  //   },
  // ];
  
  return (
    <section className="py-12 sm:py-12 px-4 bg-gradient-to-br from-blue-50 to-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-blue-800 mb-6 sm:mb-8">
          Portal & Layanan
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Portal Diskominfo */}
          <a
            href="https://diskominfo.kutaitimurkab.go.id/beranda"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden bg-white rounded-lg sm:rounded-xl shadow-sm sm:shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-400 h-full"
          >
            <div className="p-4 sm:p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-100 rounded-full flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-blue-200 transition-colors duration-300">
                <i className="fas fa-earth-americas text-blue-600 text-xl sm:text-2xl"></i>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-1 sm:mb-2">
                Portal KOMINFO
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm">
                Akses portal resmi Diskominfo Kutai Timur
              </p>
              <span className="mt-3 sm:mt-4 inline-block px-3 py-1 sm:px-4 sm:py-2 bg-blue-600 text-white text-xs sm:text-sm font-medium rounded-full group-hover:bg-blue-700 transition-colors duration-300">
                Kunjungi Portal
              </span>
            </div>
          </a>

          {/* Portal JDH */}
          <a
            href="https://jdih.kutaitimurkab.go.id/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden bg-white rounded-lg sm:rounded-xl shadow-sm sm:shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-green-400 h-full"
          >
            <div className="p-4 sm:p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-green-100 rounded-full flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-green-200 transition-colors duration-300">
                <i className="fas fa-link text-green-600 text-xl sm:text-2xl"></i>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-1 sm:mb-2">
                Portal JDH
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm">
                Akses portal resmi JDH Kutai Timur
              </p>
              <span className="mt-3 sm:mt-4 inline-block px-3 py-1 sm:px-4 sm:py-2 bg-green-600 text-white text-xs sm:text-sm font-medium rounded-full group-hover:bg-green-700 transition-colors duration-300">
                Kunjungi Portal
              </span>
            </div>
          </a>

          {/* Layanan Informasi */}
          <LayananSection />  
        </div>
      </div>
    </section>
  );
}