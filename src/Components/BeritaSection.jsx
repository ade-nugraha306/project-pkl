import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function BeritaSection() {
  const beritaDummy = [
    {
      id: 1,
      judul:
        "Kejurkab Atletik Kutim 2023 Usai, Ketua PASI Budi sebut Bakal Digelar lagi Tahun Depan",
      deskripsi:
        "Diskominfo Staper hadir dalam kegiatan workshop bertajuk “Peningkatan Efektivitas Pengelolaan Pengaduan di Lingkungan Pemerintah Kabupaten Kutai Timur”",
      gambar:
        "https://diskominfo.kutaitimurkab.go.id//storage/491/h1oGSSi94vNzUp6FSNCXho4npJExBC-metaSU1HLTIwMjQwODI5LVdBMDAwNSgxKS5qcGc=-.jpg",
      url: "https://diskominfo.kutaitimurkab.go.id/berita/detail/kejurkab-atletik-kutim-2023-usai-ketua-pasi-budi-sebut-bakal-digelar-lagi-tahun-depan",
    },
    {
      id: 2,
      judul: "Selamat Hari Gizi Nasional",
      deskripsi:
        "Tanggal 25 Januari diperingati sebagai Hari Gizi Nasional. Pada peringatan ke-63 HGN tahun 2023 ini mari bersama wujudkan masyarakat Indonesia yang sehat dan bergizi! Selamat Hari Gizi Nasional 25 Januari 2023.",
      gambar:
        "https://diskominfo.kutaitimurkab.go.id//storage/87/FWV6LVUAXBouYGfBbcT9PRLCb1jj82-metaV2hhdHNBcHAgSW1hZ2UgMjAyMy0wMS0yNSBhdCAxNy4wOC40MC5qcGVn-.jpg",
      url: "https://diskominfo.kutaitimurkab.go.id/berita/detail/hari-gizi-nasional",
    },
    {
      id: 3,
      judul: "Giat Diskominfo Staper Sosialisasikan KIM Di Bengalon",
      deskripsi:
        "SANGATTA-Dinas Komunikasi Informatika Statistik dan Persandian (Diskominfo Staper) laksanakan sosialiasi Komunitas Informasi Masyarakat (KIM) pada  kegiatan Musyawarah Desa di Kantor Kecamatan Bengalon Kamis, 04/07/2024. Kegiatan sosialisasi ini diinisiasi oleh Bidang IKP Dinas Kominfo Staper diwakilkan oleh Jabatan Fungsional Pranata Humas dan Staf yang membidangi KIM, soisalisais  disampaikan pada seluruh peserta rapat rutin musyawarah Desa dan mendapat feedback positif Plt. Camat Bengalon dan sekretaris Camat Bengalon dari seluruh peserta rapat dan akan ditindaklanjuti terkait target pembentukan KIM pada Kecamatan Bengalon dalam waktu dekat.",
      gambar:
        "https://diskominfo.kutaitimurkab.go.id//storage/473/T2BF9aa4oS98A5S2BfKHs8Ef27PBlU-metaV2hhdHNBcHAgSW1hZ2UgMjAyNC0wNy0wNCBhdCAyMS4yNS4zMC5qcGVn-.jpg",
      url: "https://diskominfo.kutaitimurkab.go.id/berita/detail/giat-diskominfo-staper-sosialisasikan-kim-di-bengalon",
    },
    {
      id: 4,
      judul:
        "Kejuaraan Sepak Takraw PSTI Kutim di Zona 3 Resmi Dimulai, Diikuti 19 Klub dari 8 Kecamatan",
      deskripsi:
        "MUARA WAHAU - Kejuraan Sepak Takraw Persatuan Sepak Takraw Indonesia (PSTI) Kutai Timur (Kutim) tidak henti-hentinya bergulir. Kali ini khusus di zona 3. Sebanyak 19 klub dari 8 kecamatan yakni Kecamatan Muara Wahau, Kongbeng, Telen, Busang, Batu Ampar, Long Mesangat, Muara Bengkal dan Muara Ancalong mengikuti kejuaaran garapan PSTI Kutim ini. Kegiatan yang digelar selama 3 hari (dari tanggal 24 hingga 26 September 2023) ini berpusat di Gedung Serba Guna (GSG) Desa Wanasari, Kecamatan Muara Wahau, Kabupaten Kutai Timur, Minggu (24/9/2023) pagi.",
      gambar:
        "https://diskominfo.kutaitimurkab.go.id//storage/xAeKDHjzYxzGZkXK4U08WHz0Xts2GApsPMUMfRRv.jpg",
      url: "https://diskominfo.kutaitimurkab.go.id/berita/detail/kejuaraan-sepak-takraw-psti-kutim-di-zona-3-resmi-dimulai-diikuti-19-klub-dari-8-kecamatan",
    },
  ];

  const beritaDummy2 = [
    {
      id: 1,
      judul:
        "Diskominfo Staper Kutim Adakan Pelatihan Pengelolaan Website KIM.ID di Kecamatan Sangkulirang",
      deskripsi:
        "SANGATTA – Jum’at (05/7/2024) Dinas Komunikasi Informatika Statistik dan Persandiaan (Diskominfo Staper) Kabupaten Kutai Timur melalui Bidang IKP dan Kehumasan melakukan pendampingan kepada Kelompok Informasi (KIM) dalam rangka Pelatihan  Pengelolaan Website KIM.ID di Kecamatan Sangkulirang.",
      gambar:
        "https://diskominfo.kutaitimurkab.go.id//storage/475/b1V7jySCIuwB0exwurO3fRudMLsxwv-metaSU1HLTIwMjQwNzA1LVdBMDA0NC5qcGc=-.jpg",
      url: "https://diskominfo.kutaitimurkab.go.id/berita/detail/diskominfo-staper-kutim-adakan-pelatihan-pengelolaan-website-kimid-di-kecamatan-sangkulirang",
    },
    {
      id: 2,
      judul: "Wabup Kasmidi Bangga Pramuka Kutim Berinovasi dalam Kegiatan",
      deskripsi:
        "SANGATTA – Wakil Ketua Majelis Pembimbing Cabang (Mabicab) Pramuka Kasmidi Bulang bangga dengan inovasi kegiatan Pramuka Kabupaten Kutim melalui gelaran Kutai Timur Camping Festival, yang dipusatkan di Bumi Perkemahan (Bumper) Pusdiklat Paskibraka Kutai Timur, di Kantor Dispora Kutim. Acara ini pun digelar selamma tiga hari mulai tanggal 24 – 26 September 2023. ",
      gambar:
        "https://diskominfo.kutaitimurkab.go.id//storage/S5ixVTwXvCr6xjoiQrdOdrCUKjZfyNgxggOPa2Dw.jpg",
      url: "https://diskominfo.kutaitimurkab.go.id/berita/detail/wabup-kasmidi-bangga-pramuka-kutim-berinovasi-dalam-kegiatan",
    },
    {
      id: 3,
      judul:
        "Kejurkab Atletik Kutim 2023 Usai, Ketua PASI Budiman Hading Sebut Bakal Digelar Lagi Tahun Depan",
      deskripsi:
        "SANGATTA - Kejuaraan kabupaten (Kejurkab) Atletik Kutai Timur (Kutim) 2023 yang digelar mulau dari tanggal 20 hingga 23 September 2023 kini telah usai. Sebanyak 475 peserta se Kutim turut serta dalam kejuaraan yang dihelat selama 3 hari di Stadion Kudungga, Kompleks UPT Kudungga, Jalan Soekarno Hatta, Kelurahan Teluk Lingga, Kecamatan Sangatta Utara, Jumat (23/9/2023) sore.",
      gambar:
        "https://diskominfo.kutaitimurkab.go.id//storage/405/I7lGJCAc6u01AbEoDGxwwebHYjsWvk-metaSU1HLTIwMjMwOTIzLVdBMDA1OC5qcGc=-.jpg",
      url: "https://diskominfo.kutaitimurkab.go.id/berita/detail/kejurkab-atletik-kutim-2023-usai-ketua-pasi-budiman-hading-sebut-bakal-digelar-lagi-tahun-depan",
    },
    {
      id: 4,
      judul:
        "Kejuaraan Sepak Takraw PSTI Kutim di Zona 3 Resmi Dimulai, Diikuti 19 Klub dari 8 Kecamatan",
      deskripsi:
        "MUARA WAHAU - Kejuraan Sepak Takraw Persatuan Sepak Takraw Indonesia (PSTI) Kutai Timur (Kutim) tidak henti-hentinya bergulir. Kali ini khusus di zona 3. Sebanyak 19 klub dari 8 kecamatan yakni Kecamatan Muara Wahau, Kongbeng, Telen, Busang, Batu Ampar, Long Mesangat, Muara Bengkal dan Muara Ancalong mengikuti kejuaaran garapan PSTI Kutim ini. Kegiatan yang digelar selama 3 hari (dari tanggal 24 hingga 26 September 2023) ini berpusat di Gedung Serba Guna (GSG) Desa Wanasari, Kecamatan Muara Wahau, Kabupaten Kutai Timur, Minggu (24/9/2023) pagi.",
      gambar:
        "https://diskominfo.kutaitimurkab.go.id//storage/xAeKDHjzYxzGZkXK4U08WHz0Xts2GApsPMUMfRRv.jpg",
      url: "https://diskominfo.kutaitimurkab.go.id/berita/detail/kejuaraan-sepak-takraw-psti-kutim-di-zona-3-resmi-dimulai-diikuti-19-klub-dari-8-kecamatan",
    },
  ];

  return (
    <section className="py-16 bg-gray-100" id="beritaSection">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-blue-800 mb-10 text-center">
          Berita Terbaru
        </h2>

        {/* Swiper Pertama */}
        <div className="mb-12">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 2500 }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {beritaDummy.map((berita) => (
              <SwiperSlide key={berita.id}>
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition flex flex-col h-full">
                  {berita.gambar && (
                    <div className="h-48 overflow-hidden rounded-t-lg">
                      <img
                        src={berita.gambar}
                        alt={berita.judul}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="min-h-[60px] mb-3">
                      {" "}
                      {/* Container dengan tinggi minimum untuk judul */}
                      <h3 className="text-xl font-semibold text-blue-700 line-clamp-2">
                        {berita.judul}
                      </h3>
                    </div>
                    <div className="flex-1 mb-4">
                      {" "}
                      {/* Container fleksibel untuk deskripsi */}
                      <p className="text-gray-700 text-sm line-clamp-3">
                        {berita.deskripsi}
                      </p>
                    </div>
                    {berita.url && (
                      <a
                        href={berita.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium self-start"
                      >
                        Baca Selengkapnya →
                      </a>
                    )}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Swiper Kedua */}
        <div>
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3500 }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {beritaDummy2.map((berita) => (
              <SwiperSlide key={berita.id}>
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition flex flex-col h-full">
                  {berita.gambar && (
                    <div className="h-48 overflow-hidden rounded-t-lg">
                      <img
                        src={berita.gambar}
                        alt={berita.judul}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="min-h-[60px] mb-3">
                      {" "}
                      {/* Container dengan tinggi minimum untuk judul */}
                      <h3 className="text-xl font-semibold text-blue-700 line-clamp-2">
                        {berita.judul}
                      </h3>
                    </div>
                    <div className="flex-1 mb-4">
                      {" "}
                      {/* Container fleksibel untuk deskripsi */}
                      <p className="text-gray-700 text-sm line-clamp-3">
                        {berita.deskripsi}
                      </p>
                    </div>
                    {berita.url && (
                      <a
                        href={berita.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium self-start"
                      >
                        Baca Selengkapnya →
                      </a>
                    )}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
