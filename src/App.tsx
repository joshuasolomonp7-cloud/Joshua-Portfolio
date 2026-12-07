import { useCallback, useRef, useState } from 'react';
import { Preloader } from './components/Preloader';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { TopIndexBar } from './components/TopIndexBar';
import { HeroBlock } from './components/HeroBlock';
import { CyHubShowcase } from './components/CyHubShowcase';
import { ProjectsIndex } from './components/ProjectsIndex';
import { AcademicAndSkills } from './components/AcademicAndSkills';
import { FooterContact } from './components/FooterContact';

export function App() {
  const portraitRef = useRef<HTMLElement | null>(null);
  const [heroRevealed, setHeroRevealed] = useState(false);

  const handleBootComplete = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#0A0A0A] text-[#F4F4F0]">
      <Preloader targetRef={portraitRef} onComplete={handleBootComplete} />
      <ScrollProgressBar />
      <TopIndexBar />
      <main>
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <HeroBlock portraitRef={portraitRef} revealed={heroRevealed} />
        </div>
        <CyHubShowcase />
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <ProjectsIndex />
          <AcademicAndSkills />
        </div>
      </main>
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <FooterContact />
      </div>
    </div>
  );
}

export default App;
