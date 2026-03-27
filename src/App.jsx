import Nav from "./components/Navigation";
import "./App.css";
import Cursor from "./components/Cursor";
import MobileNav from "./components/MobileNav";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Stack from "./components/Stack";
import Projects from "./components/Projects";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Cursor />
      <Nav />
      <MobileNav />
      {/* Background-grid */}
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>
      <div className="noise"></div>
      <div className="grid-lines"></div>
      <Hero />
      <Services />
      <Stack />
      <Projects />
      <Process />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
