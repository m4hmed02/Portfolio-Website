import { ThemeProvider } from "./components/ThemeContext";
import { ScrollProgress } from "./components/ScrollProgress";
import { LoadingAnimation } from "./components/LoadingAnimation";
import { Navbar } from "./components/Navbar";
import { HeroTyping } from "./components/HeroTyping";
import { About } from "./components/About";
import { SkillsSection } from "./components/Skills";
import { Statistics } from "./components/Statistics";
import { Services } from "./components/Services";
import { ProjectsWithFilter } from "./components/ProjectsWithFilter";
import { CodeShowcase } from "./components/CodeShowcase";
import { Timeline } from "./components/Timeline";
import { Certifications } from "./components/Certifications";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        <LoadingAnimation />
        <ScrollProgress />
        <Navbar />
        <HeroTyping />
        <About />
        <SkillsSection />
        <Statistics />
        <Services />
        <ProjectsWithFilter />
        <CodeShowcase />
        <Timeline />
        <Certifications />
        <Contact />
        <Testimonials />
        <Footer />
      </div>
    </ThemeProvider>
  );
}