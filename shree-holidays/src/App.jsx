import Preloader from "./components/Preloader";
import Notice from "./components/Notice";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import Packages from "./components/Packages";
import Experiences from "./components/Experiences";
import Journey from "./components/Journey";
import WhyUs from "./components/Why";
import Planner from "./components/Planner";
import Gallery from "./components/Gallery";
import { Reviews, FAQ } from "./components/Social";
import { CTA, Footer, FloatingActions } from "./components/Footer";

export default function App() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <Destinations />
        <Packages />
        <Experiences />
        <Journey />
        <WhyUs />
        <Planner />
        <Gallery />
        <Reviews />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <FloatingActions />
      <Notice />
    </>
  );
}