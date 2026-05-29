import Navbar from "../components/layout/Navbar";
import HeroBanner from "../components/home/HeroBanner";
import FeaturedPackages from "../components/home/FeaturedPackages";
import PopularDestinations from "../components/home/PopularDestinations";
import WhyChooseUs from "../components/home/WhyChooseUs";
import LatestBlogs from "../components/home/LatestBlogs";
import QuickEnquiryForm from "../components/home/QuickEnquiryForm";
import Footer from "../components/layout/Footer";

export default function HomePage() {
  return (
    <div>
      <Navbar />
      <HeroBanner />
      <FeaturedPackages />
      <PopularDestinations />
      <WhyChooseUs />
      <LatestBlogs />
      <QuickEnquiryForm />
      <Footer />
    </div>
  );
}