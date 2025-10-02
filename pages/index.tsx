import { useState, useEffect } from 'react';

import About from '../components/About';
import Education from '../components/Education';
import WorkExperience from '../components/WorkExperience';
import News from '../components/News';
import ResearchExperience from '../components/ResearchExperience';
import Achievements from '../components/Achievements';
import Leadership from '../components/Leadership';
import Skills from '../components/Skills';

const Index = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <About />
      <News />
      <ResearchExperience />
      <WorkExperience />
      <Education />
      <Achievements />
      <Leadership />
      <Skills />
    </>
  );
};

export default Index;
