import React from 'react';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Projects from './Projects';
import Skills from './Skills';
import Contact from './Contact';

const Main = () => (
  <div className="relative min-h-screen bg-white text-[#10132C] overflow-x-hidden">
    <div className="page-blob w-[420px] h-[420px] bg-[#EDE9FE] -top-24 -left-24" aria-hidden="true" />
    <div className="page-blob w-[380px] h-[380px] bg-[#F5F3FF] top-[45%] -right-32" aria-hidden="true" />
    <div className="page-blob w-[300px] h-[300px] bg-[#ECFDF5] bottom-0 left-[30%]" aria-hidden="true" />
    <div className="relative z-10">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </div>
  </div>
);

export default Main;
