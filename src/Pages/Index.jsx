import Berita from "../Components/BeritaSection";
import Footer from "../Components/Footer";
import Hero from "../Components/HeroIndex";
import Layanan from "../Components/PortalSection";
import Navbar from "../Components/Navbar";

export default function Index() {
  return (
    <>
      <Navbar />
      <Hero />
      <Layanan />
      <Berita />
      <Footer />
    </>
  );
}
