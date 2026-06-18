import TopNav from "@/components/TopNav";
import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import About from "@/components/About";
import Milestone from "@/components/Milestone";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import CaseStudies from "@/components/CaseStudies";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <TopNav />
      <Navbar />
      <HeroSlider />
      <About />
      <Milestone />
      <Services />
      <Portfolio />
      <CaseStudies />
      <Reviews />
      <Footer />
    </>
  );
}
