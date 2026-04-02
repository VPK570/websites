import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Schedule from "@/components/Schedule";
import Trainers from "@/components/Trainers";
import MembershipPlans from "@/components/MembershipPlans";
import Transformations from "@/components/Transformations";
import JoinForm from "@/components/JoinForm";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Schedule />
      <Trainers />
      <MembershipPlans />
      <Transformations />
      <JoinForm />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
