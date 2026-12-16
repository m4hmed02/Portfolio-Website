import { JsonLd } from "./components/JsonLd";
import { ScrollProgress } from "./components/ScrollProgress";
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
import { getProjects, getSkills, getTestimonials } from "@/lib/portfolio-data";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [projects, skills, testimonials] = await Promise.all([
    getProjects(),
    getSkills(),
    getTestimonials(),
  ]);
  const personId = `${SITE_URL}/#person`;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <ScrollProgress />
      <header>
        <Navbar />
        <HeroTyping />
      </header>
      <main id="main-content">
        <About />
        <SkillsSection initialSkills={skills} />
        <Statistics />
        <Services />
        <ProjectsWithFilter initialProjects={projects} />
        <Certifications />
        <CodeShowcase />
        <Timeline />
        <Contact />
        <Testimonials initialTestimonials={testimonials} />
      </main>
      <Footer />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": personId,
              name: "Muhammad Ahmed",
              alternateName: "ahmeddecodes",
              jobTitle: "Full Stack and Mobile App Developer",
              url: SITE_URL,
              image: `${SITE_URL}/opengraph-image`,
              sameAs: [
                "https://github.com/m4hmed02",
                "https://www.linkedin.com/in/muhammad-ahmed27",
                "https://x.com/_mahmed_02",
              ],
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Air University",
              },
              knowsAbout: [
                "MERN stack development",
                "Full-stack web development",
                "Mobile app development",
                "Android development",
                "Kotlin",
                "Java",
                "MongoDB",
                "Express.js",
                "React",
                "Node.js",
              ],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Islamabad",
                addressRegion: "Islamabad Capital Territory",
                addressCountry: "Pakistan",
              },
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: SITE_URL,
              name: "ahmeddecodes",
              alternateName: "Muhammad Ahmed portfolio",
              publisher: { "@id": personId },
            },
            {
              "@type": "ProfilePage",
              "@id": `${SITE_URL}/#profile`,
              url: SITE_URL,
              name: "Muhammad Ahmed | ahmeddecodes",
              mainEntity: { "@id": personId },
              isPartOf: { "@id": `${SITE_URL}/#website` },
            },
          ],
        }}
      />
    </div>
  );
}
