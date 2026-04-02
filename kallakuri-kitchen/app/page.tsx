import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import ChefSpecials from "./components/ChefSpecials";
import Gallery from "./components/Gallery";
import Reservations from "./components/Reservations";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <ChefSpecials />
      <Gallery />
      <Reservations />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
