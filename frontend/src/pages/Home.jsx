import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Trusted from "../components/Trusted";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import DashboardPreview from "../components/DashboardPreview";
import WhyChoose from "../components/WhyChoose";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
function Home() {
  return (
    <div className="bg-slate-950 text-white">

      <Navbar />

      <Hero />

      <Trusted />
      <Features />
      <HowItWorks />
      <DashboardPreview />
      <WhyChoose />
      <CTA />
      <Footer />

    </div>
  );
}

export default Home;