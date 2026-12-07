import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import Skills from "../components/Skills.jsx";
import Education from "../components/Education.jsx";
import Work from "../components/Work.jsx";
import Experience from "../components/Experience.jsx";
import Contact from "../components/Contact.jsx";
import usePageMeta from "../utils/usePageMeta.js";

const Home = () => {
  usePageMeta(
    "Niraj Bhusal | Frontend Developer | SAP B1/HANA Experience",
    "Niraj Bhusal — Computer Engineering student at NCIT, Pokhara University. Frontend developer (React) with hands-on experience in SAP Business One, SAP HANA, and Crystal Reports. Creator of SecureShield, winner of NCIT's Final Year Project Exhibition.",
  );
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Education />
      <Work />
      <Experience />
      <Contact />
    </>
  );
};

export default Home;
