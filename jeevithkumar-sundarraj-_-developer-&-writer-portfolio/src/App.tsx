import { AboutEducation } from './components/AboutEducation';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { ExperienceWorks } from './components/ExperienceWorks';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSkills } from './components/ServicesSkills';
import { usePortfolioData } from './hooks/usePortfolioData';

export default function App() {
  const { data, isLoading } = usePortfolioData();

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      <Header />
      <main>
        <Hero />
        <AboutEducation />
        <ExperienceWorks
          experience={data.experience}
          isLoading={isLoading}
        />
        <ServicesSkills />
        <Certifications
          certifications={data.certifications}
          isLoading={isLoading}
          lastUpdated={data.lastUpdated}
        />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
