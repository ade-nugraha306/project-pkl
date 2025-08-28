import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { Link } from "react-router";
import { motion as Motion } from "framer-motion";

import background from "../assets/images/background23.jpg";

export default function Hero() {
  const allAgendas = [
    {
      title: "Pameran Museum Bahari",
      date: "30 Jan – 22 Jun",
      description:
        "Pameran tahunan yang menampilkan sejarah kelautan Indonesia, termasuk artefak, kapal tradisional, dan dokumentasi budaya bahari.",
      status: "upcoming",
    },
    {
      title: "Jakarta Lebaran Fair",
      date: "19 Mar – 06 May",
      description:
        "Festival rakyat menyambut Hari Raya Idul Fitri, menampilkan bazar UMKM, pertunjukan musik, dan wahana bermain untuk keluarga.",
      status: "past",
    },
    {
      title: "Pentas Seni Budaya Betawi",
      date: "10 Apr – 12 Apr",
      description:
        "Pertunjukan budaya Betawi yang menghadirkan lenong, tari tradisional, dan musik gambang kromong di Taman Ismail Marzuki.",
      status: "past",
    },
    {
      title: "Car Free Day & Vaksin Massal",
      date: "07 May",
      description:
        "Kegiatan car free day dengan layanan vaksinasi gratis untuk masyarakat, serta hiburan musik jalanan dan senam bersama.",
      status: "past",
    },
    {
      title: "Festival Kuliner Nusantara",
      date: "15 Jun – 17 Jun",
      description:
        "Rangkaian acara kuliner dari berbagai daerah di Indonesia yang diselenggarakan di Lapangan Monas, terbuka untuk umum.",
      status: "upcoming",
    },
  ];

  const [tabDirection, setTabDirection] = useState("right");
  const [activeTab, setActiveTab] = useState("upcoming");
  const filteredAgendas = allAgendas.filter((a) => a.status === activeTab);
  const [selectedAgenda, setSelectedAgenda] = useState(
    allAgendas.find((a) => a.status === "upcoming")
  );

  return (
    <Motion.section
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="pt-24 w-full h-full bg-cover bg-center bg-no-repeat min-h-screen flex items-center"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-10 items-start lg:items-center min-h-[80vh]">
          {/* Kiri: Welcome Text */}
          <div className="w-full md:w-3/4 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-600 mb-4">
              Selamat Datang di Website DISKOMINFO
            </h1>
            <p className="text-lg text-white mb-6 max-w-2xl mx-auto md:mx-0">
              Menyediakan informasi terbaru dan layanan publik bagi warga kota
              dengan cepat, transparan, dan profesional.
            </p>
            <button
              className="btn"
              onClick={() => document.getElementById("my_modal_3").showModal()}
            >
              Lihat Layanan
            </button>
            <dialog id="my_modal_3" className="modal">
              <div className="modal-box">
                <form method="dialog">
                  <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                    ✕
                  </button>
                </form>
                <h3 className="font-bold text-lg">Gerbang Layanan</h3>
                <ul className="py-4 list-disc list-inside text-sm space-y-1">
                  <li>
                  Pembuatan dan pengelolaan website pemerintah
                  </li>
                  <li>Pejabat Pengelola Informasi dan Dokumentasi (PPID) – pelayanan permintaan informasi publik</li>
                  <li>Publikasi kegiatan pemerintah melalui media sosial dan website</li>
                  <li>Kampanye literasi digital & sosialisasi kebijakan publik</li>
                </ul>
              </div>
            </dialog>
          </div>

          {/* Kanan: Kalender + Agenda */}
          <div className="w-full md:w-2/5 space-y-6">
            {/* Tab Switch */}
            <div className="flex space-x-4 mb-2">
              <button
                onClick={() => {
                  setTabDirection("left");
                  setActiveTab("upcoming");
                  setSelectedAgenda(
                    allAgendas.find((a) => a.status === "upcoming")
                  );
                }}
                className={`px-4 py-1 text-sm rounded font-medium ${
                  activeTab === "upcoming"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                Agenda Terbaru
              </button>
              <button
                onClick={() => {
                  setTabDirection("right");
                  setActiveTab("past");
                  setSelectedAgenda(
                    allAgendas.find((a) => a.status === "past")
                  );
                }}
                className={`px-4 py-1 text-sm rounded font-medium ${
                  activeTab === "past"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                Agenda Berlalu
              </button>
            </div>

            {/* Kalender + Agenda */}
            <div className="bg-white p-4 rounded-lg shadow border">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Kalender */}
                <div className="w-full md:w-1/2 h-64 overflow-hidden rounded-lg">
                  <Calendar className="w-full h-full text-sm [&>*]:!w-full" />
                </div>

                {/* Daftar Agenda */}
                <div className="w-full md:w-1/2">
                  <h2 className="text-sm font-semibold text-blue-700 mb-2">
                    {activeTab === "upcoming"
                      ? "Agenda Terbaru"
                      : "Agenda Berlalu"}
                  </h2>
                  <Motion.ul
                    key={activeTab}
                    initial={{
                      x: tabDirection === "left" ? 100 : -100,
                      opacity: 0,
                    }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{
                      x: tabDirection === "left" ? -100 : 100,
                      opacity: 0,
                    }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="space-y-2 text-sm max-h-48 overflow-y-auto pr-2"
                  >
                    {filteredAgendas.map((agenda, index) => (
                      <li
                        key={index}
                        onClick={() => setSelectedAgenda(agenda)}
                        className="border-l-4 border-yellow-400 pl-2 cursor-pointer hover:bg-yellow-50 transition p-1 rounded"
                      >
                        <p className="font-medium">{agenda.title}</p>
                        <span className="text-gray-500 text-sm">
                          {agenda.date}
                        </span>
                      </li>
                    ))}
                  </Motion.ul>
                  <Link
                    to="/"
                    className="text-blue-700 text-xs mt-3 inline-block hover:underline"
                  >
                    Kembali
                  </Link>
                </div>
              </div>
            </div>

            {/* Detail Agenda yang Dipilih */}
            <div className="bg-white p-4 rounded-lg shadow border min-h-[150px]">
              <h2 className="text-lg font-semibold text-blue-700 mb-2">
                Informasi Agenda
              </h2>
              {selectedAgenda ? (
                <div>
                  <h3 className="text-md font-bold text-gray-800">
                    {selectedAgenda.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-1">
                    {selectedAgenda.date}
                  </p>
                  <p className="text-sm text-gray-700">
                    {selectedAgenda.description}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-gray-500 italic">
                  Klik agenda untuk melihat detail informasi.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </Motion.section>
  );
}
