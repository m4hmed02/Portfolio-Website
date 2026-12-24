import { JsonLd } from "./components/JsonLd";
import { ScrollProgress } from "./components/ScrollProgress";
import { Navbar } from "./components/Navbar";
import { HeroTyping } from "./components/HeroTyping";
import { About } from "./components/About";
import { SkillsSection } from "./components/Skills";
import { Statistics } from "./components/Statistics";
import { Services } from "./components/Services";
import { ProjectsWithFilter } from "./components/ProjectsWithFilter";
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
    <div className="min-h-screen bg-stone-50 dark:bg-[#111827] transition-colors duration-300">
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
              jobTitle: "Software Developer & Digital Solutions Consultant",
              description: "Muhammad Ahmed builds custom web apps, mobile apps, SaaS products, and desktop software for businesses in Pakistan. He turns business challenges into working digital products.",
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
                "Custom web application development",
                "Mobile app development for businesses",
                "SaaS product development",
                "E-commerce website development",
                "Business software development",
                "Digital transformation for small businesses",
                "Full-stack MERN development",
                "React Native mobile apps",
                "Android app development",
                "API development and integration",
              ],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Islamabad",
                addressRegion: "Islamabad Capital Territory",
                addressCountry: "Pakistan",
              },
            },
            {
              "@type": "ProfessionalService",
              "@id": `${SITE_URL}/#service`,
              name: "ahmeddecodes — Custom Software Development",
              description: "Custom web apps, mobile apps, SaaS products, and desktop software built for businesses in Pakistan and worldwide.",
              url: SITE_URL,
              founder: { "@id": personId },
              areaServed: ["Pakistan", "Worldwide"],
              serviceType: [
                "Web Application Development",
                "Mobile App Development",
                "SaaS Product Development",
                "E-commerce Development",
                "Desktop Application Development",
              ],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Islamabad",
                addressCountry: "Pakistan",
              },
              priceRange: "$$",
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: SITE_URL,
              name: "ahmeddecodes",
              alternateName: "Muhammad Ahmed — Custom Software Development",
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
