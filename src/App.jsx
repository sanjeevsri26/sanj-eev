import "@fontsource/tagesschrift";
import  './components/Main.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Certificates from './components/Certificate';
import Footer from './components/Footer';
 // defaults to weight 400
import ScrollToTop from './components/ScrollToTop';
import SocialIcons from "./components/SocialIcons";
import Services from "./components/Services";




function App() {
   useEffect(() =>{
    Aos.init()
   }, [])
  


  return (
    <>
      <Navbar />
      <Sidebar />
      <Home />
      <Experience />
      <Skills />
      <Projects />
      <Certificates />
      <Services />
      <ScrollToTop />
      <SocialIcons />

      <Footer />




   
    </>
  )
}

export default App;
