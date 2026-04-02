import TopNavBar from "@/components/TopNavBar";
import HeroSection from "@/components/HeroSection";
import ServicesGrid from "@/components/ServicesGrid";
import HowItWorks from "@/components/HowItWorks";
import WhyChooseUs from "@/components/WhyChooseUs";
import QuoteForm from "@/components/QuoteForm";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <TopNavBar />
      <HeroSection />
      <ServicesGrid />
      <HowItWorks />
      <WhyChooseUs />
      <QuoteForm />
      <Testimonials />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
