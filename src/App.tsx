// src/App.tsx
import React from 'react';
import { GlobalStyle } from './styles/GlobalStyle';
import Header from './components/Header';
import LogoSlider from './components/LogoSlider';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import StatsSection from './components/StatsSection';
import ProgramSection from './components/ProgramSection';
import TechnologySection from'./components/TechnologySection';
import ExpertSection from './components/ExpertSection';

function App() {
  return (
    <>
      <GlobalStyle />
      <Header />
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
      <LogoSlider />
      <ProgramSection />
      <TechnologySection />
      <ExpertSection/>
    </>
  );
}

export default App;