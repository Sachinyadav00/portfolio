import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import SkillsSection from "./pages/Skills";
import Contact from "./pages/Contact";
import ScrollAnimationWrapper from "./components/ScrollAnimationWrapper";
import Container from "./container/Container";
import Projects from "./pages/Projects";
import About from "./pages/About";

const App = () => {
  return (
    <>
      <div className="relative min-h-screen bg-gradient-to-b from-[#f8fbff] via-[#eef7ff] to-[#dff8ff] overflow-hidden">
        {/* Mesh Gradient Blobs */}
        <div className="absolute -top-48 -left-48 w-[600px] h-[600px] bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
        <div className="absolute top-40 -right-48 w-[500px] h-[500px] bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>

        {/* Page Content */}
        <div className="relative z-10">
          <Container>
            <Navbar />
            <div className="mt-[70px]">
              <ScrollAnimationWrapper>
                <Home />
              </ScrollAnimationWrapper>
              <ScrollAnimationWrapper delay={0.2}>
                <SkillsSection />
              </ScrollAnimationWrapper>
              <ScrollAnimationWrapper delay={0.4}>
                <Projects />
              </ScrollAnimationWrapper>
               <ScrollAnimationWrapper delay={0.6}>
                <About />
              </ScrollAnimationWrapper>
              <ScrollAnimationWrapper delay={0.8}>
                <Contact />
              </ScrollAnimationWrapper>
            </div>
          </Container>
        </div>
      </div>
    </>
  );
};

export default App;
