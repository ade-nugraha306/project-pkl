import React from "react";

export default function Footer() {
  return (
    <footer
      className="bg-blue-800 text-white w-full py-4 lg:py-5"
      id="footerSection"
    >
      <div className="px-4 w-full max-w-screen-xl mx-auto">
        {/* Container utama untuk kontak dan media sosial */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-6 mb-4">
          {/* Kontak Kami - selalu full width di mobile, sejajar di desktop */}
          <div className="w-full md:w-auto md:flex-1 text-center md:text-left">
            <h4 className="text-lg lg:text-xl font-semibold border-b-2 border-white pb-1 lg:pb-1.5 inline-block">
              Kontak Kami
            </h4>
            <address className="not-italic text-sm lg:text-base space-y-1 lg:space-y-2 mt-3">
              <p className="flex items-center justify-center md:justify-start gap-2 lg:gap-3">
                <i className="fas fa-map-marker-alt w-4"></i>
                Jl. Prof. Dr. Sudiatmo
              </p>
              <p className="flex items-center justify-center md:justify-start gap-2 lg:gap-3">
                <i className="fas fa-phone-alt w-4"></i>
                (0549) 2021207
              </p>
              <p className="flex items-center justify-center md:justify-start gap-2 lg:gap-3">
                <i className="fas fa-envelope w-4"></i>
                diskominfo@kutaitimurkab.go.id
              </p>
            </address>
          </div>

          {/* Media Sosial - selalu full width di mobile, sejajar di desktop */}
          <div className="w-full md:w-auto md:flex-1">
            <div className="text-center md:text-right">
              <h4 className="text-lg lg:text-xl font-semibold border-b-2 border-white pb-1 lg:pb-1.5 inline-block">
                Ikuti Kami
              </h4>
            </div>
            <div className="flex justify-center md:justify-end gap-3 lg:gap-4 mt-3">
              {[
                {
                  icon: "fa-facebook",
                  href: "https://www.facebook.com/diskominfo.kutaitimur",
                },
                {
                  icon: "fa-instagram",
                  href: "https://www.instagram.com/kominfo.kutim/",
                },
                {
                  icon: "fa-tiktok",
                  href: "https://www.tiktok.com/@kominfo.kutaitimur",
                },
                {
                  icon: "fa-youtube",
                  href: "https://www.youtube.com/@KominfoKutim",
                },
                { icon: "fa-x-twitter", href: "https://x.com/KominfoKutim" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-700 hover:bg-blue-600 rounded-full w-8 h-8 lg:w-9 lg:h-9 flex items-center justify-center transition-transform hover:scale-105"
                  aria-label={social.icon.replace("fa-", "")}
                >
                  <i
                    className={`fa-brands ${social.icon} text-white text-sm lg:text-base`}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright - selalu di bawah */}
        <div className="text-center text-sm lg:text-base mt-4 border-t border-white/30 pt-4">
          <p>
            &copy; {new Date().getFullYear()} Dinas Komunikasi Informatika
            Statistik dan Persandian
          </p>
        </div>
      </div>
    </footer>
  );
}
