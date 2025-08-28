import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import banner from "../assets/images/f14.png";
import bg1 from "../assets/images/background23.jpg";
import bg2 from "../assets/images/f1.jpg";
import bg3 from "../assets/images/f2.jpg";
import bg4 from "../assets/images/f6.jpg";
import bg6 from "../assets/images/IMG_20171129_215640.png";
import bg8 from "../assets/images/tugubundarmasjidalfaruq.png";
import bg11 from "../assets/images/sangatta.png";
export default function HeroIndex() {
  const bannerImage = [
    banner,
    bg1,
    bg2,
    bg3,
    bg4,
    bg6,
    bg8,
    bg11,
  ];
  return (
    <section className="w-full">
      {/* Banner */}
      <div className="w-full">
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 3000 }}
          loop
          className="w-full h-[500px] md:h-[600px]"
        >
          {bannerImage.map((image, index) => (
            <SwiperSlide key={index}>
              <img
                src={image}
                alt={`banner-${index}`}
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Statistik */}
      <div className="px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-white font-bold text-center mt-4">
        <div className="bg-gray-800 p-4 rounded-lg transition-transform duration-300 hover:scale-105 hover:shadow-lg">
          <h2 className="text-3xl">3</h2>
          <p>Informasi Setiap Saat</p>
        </div>
        <div className="bg-yellow-500 p-4 rounded-lg transition-transform duration-300 hover:scale-105 hover:shadow-lg">
          <h2 className="text-3xl">5</h2>
          <p>Informasi Berkala</p>
        </div>
        <div className="bg-yellow-200 text-black p-4 rounded-lg transition-transform duration-300 hover:scale-105 hover:shadow-lg">
          <h2 className="text-3xl">0</h2>
          <p>Informasi Serta Merta</p>
        </div>
        <div className="bg-green-500 p-4 rounded-lg transition-transform duration-300 hover:scale-105 hover:shadow-lg">
          <h2 className="text-3xl">1</h2>
          <p>Agenda</p>
        </div>
      </div>

      {/* Head of Department - Larger Version */}
      {/* <div className="container mx-auto px-4 my-8 sm:my-12">
        <div className="w-full max-w-6xl mx-auto bg-white bg-opacity-10 rounded-xl p-6 sm:p-8 shadow-lg flex flex-col lg:flex-row items-center gap-6 sm:gap-8">
          {/* Gambar Kepala Dinas - Larger */}
      {/* <div className="relative flex-shrink-0">
            <img
              src="https://diskominfo.kutaitimurkab.go.id/uploads/kadis.png"
              alt="Kepala Dinas"
              className="w-48 h-48 sm:w-56 sm:h-56 object-cover rounded-full border-4 border-blue-300 shadow-lg"
            />
            <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-sm font-bold px-4 py-2 rounded-full whitespace-nowrap">
              Kepala Dinas
            </div>
          </div> */}

      {/* Teks - Larger */}
      {/* <div className="text-center lg:text-left">
            <h4 className="text-2xl sm:text-3xl text-blue-500 font-bold leading-tight mb-2 sm:mb-4">
              Ronny Bonar Hamonangan Siburian, SE., M.A.P.
            </h4>
            <p className="text-gray-500 text-base sm:text-lg mb-4 sm:mb-6">
              Kepala Dinas Komunikasi dan Informatika Statistik dan Persandian
            </p>
            <div className="bg-white bg-opacity-20 rounded-lg p-4 sm:p-5">
              <p className="text-black font-semibold italic text-lg sm:text-xl">
                "Menata Kutai Timur Sejahtera Untuk Semua"
              </p>
            </div>
          </div>
        </div>
      </div> */}
    </section>
  );
}
