import Navbar from "../components/layout/Navbar";
import HeroBanner from "../components/home/HeroBanner";
import FeaturedPackages from "../components/home/FeaturedPackages";
import Footer from "../components/layout/Footer";

export default function HomePage() {
  return (
    <div>
      <Navbar />
      <HeroBanner />
      <FeaturedPackages />
      <Footer />
    </div>
  );
}