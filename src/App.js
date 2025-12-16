// src/App.js

import GlobalStyles from './components/GlobalStyles';
import Hero from './components/Hero/Hero';
import Projects from './components/Projects/Projects';
import Header from './components/Header/Header';
import Separator from './components/Separator/Separator'; // <-- Import Separator
import { motion } from 'framer-motion';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
function App() {
  return (
    <>
      <GlobalStyles />
      <Header />
      <motion.main>
        <motion.main
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.7 }} /* Delay after header loads */
      >
        <Hero />
        
        <Separator /> {/* <-- Separator after Hero */}
        
        <Projects /> 
        
        <Separator /> {/* <-- Separator after Projects */}
        <About />
        <Contact />
        <Footer />
      </motion.main>
        </motion.main>
   </>
  );
}
export default App ;