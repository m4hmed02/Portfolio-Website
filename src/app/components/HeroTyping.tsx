"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { TypeAnimation } from 'react-type-animation';
import { useEffect, useState } from "react";
import { getPublicProfile } from "@/lib/profile-client";

export function HeroTyping() {
  const [profile, setProfile] = useState({
    email: "2704muhammadahmed@gmail.com",
    whatsapp: "923115168949",
    github: "https://github.com/m4hmed02",
    linkedin: "https://www.linkedin.com/in/dev-mahmed/",
    resumeUrl: "",
  });

  useEffect(() => {
    getPublicProfile()
      .then((data) => {
        if (data.email) setProfile(data);
      })
      .catch(() => {});
  }, []);

  const whatsappLink = profile.whatsapp?.startsWith("http")
    ? profile.whatsapp
    : `https://wa.me/${profile.whatsapp?.replace(/\+/g, "").replace(/\s+/g, "")}`;

  const scrollToSection = (id: string) => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    document.getElementById(id)?.scrollIntoView({ behavior });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-stone-50 dark:bg-[#111827]">
      <div className="container mx-auto px-6 pt-24 pb-16 sm:pt-28 sm:pb-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-2xl sm:text-5xl md:text-7xl font-bold mb-4 text-gray-900 dark:text-stone-100" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
              Muhammad Ahmed<br />
              <span className="text-xl sm:text-2xl md:text-3xl leading-tight text-[#426b91] dark:text-[#9ab0c7]">
                Turning Business{" "}
                <br className="sm:hidden" />
                Challenges into{" "}
                <br className="sm:hidden" />
                Digital Solutions
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-2 h-16 sm:h-20 flex items-center justify-center"
          >
            <TypeAnimation
              sequence={[
                'Web, Mobile & Desktop Applications',
                2000,
                'Turning Ideas into Working Software',
                2000,
                'Digital Products for Real Business Needs',
                2000,
                'Building Tools That Make Work Easier',
                2000,
              ]}
              wrapper="p"
              speed={50}
              className="w-full max-w-full text-balance text-center text-base sm:text-xl md:text-3xl text-gray-700 dark:text-gray-300"
              style={{ fontFamily: "var(--font-manrope), sans-serif", fontWeight: 600, display: "block" }}
              repeat={Infinity}
            />
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
              A clear process, thoughtful execution, and a digital solution built around your goals.
            </p>
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex justify-center gap-3 mb-6"
          >
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
              className="group inline-flex min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#426b91] px-2.5 py-3 text-[13px] font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#355875] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-300 sm:flex-none sm:px-8 sm:py-4 sm:text-base"
              style={{ fontFamily: "var(--font-manrope), sans-serif", fontWeight: 600 }}
            >
              Get In Touch
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("projects");
              }}
              className="group inline-flex min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-gray-300 bg-white px-2.5 py-3 text-[13px] font-semibold text-gray-900 transition-colors duration-200 hover:bg-stone-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:border-gray-700 dark:bg-[#192231] dark:text-stone-100 dark:hover:bg-[#202d3f] dark:focus-visible:outline-blue-300 sm:flex-none sm:px-8 sm:py-4 sm:text-base"
              style={{ fontFamily: "var(--font-manrope), sans-serif", fontWeight: 600 }}
            >
              View Projects
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            role="group"
            aria-label="Contact and social links"
            className="flex flex-wrap justify-center gap-3"
          >
            {profile.email && (
              <a href={`mailto:${profile.email}`} aria-label="Send Email" className="flex h-12 w-12 items-center justify-center rounded-xl border border-stone-200 bg-white text-gray-600 transition-colors hover:border-[#426b91] hover:text-[#426b91] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-gray-700 dark:bg-[#192231] dark:text-gray-300 dark:hover:border-[#9ab0c7] dark:hover:text-[#9ab0c7] dark:focus-visible:outline-blue-300">
                <EmailIcon aria-hidden="true" className="h-6 w-6" />
              </a>
            )}
            {profile.whatsapp && (
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="flex h-12 w-12 items-center justify-center rounded-xl border border-stone-200 bg-white text-gray-600 transition-colors hover:border-[#426b91] hover:text-[#426b91] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-gray-700 dark:bg-[#192231] dark:text-gray-300 dark:hover:border-[#9ab0c7] dark:hover:text-[#9ab0c7] dark:focus-visible:outline-blue-300">
                <WhatsAppIcon aria-hidden="true" className="h-6 w-6" />
              </a>
            )}
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="View GitHub Profile" className="flex h-12 w-12 items-center justify-center rounded-xl border border-stone-200 bg-white text-gray-600 transition-colors hover:border-[#426b91] hover:text-[#426b91] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-gray-700 dark:bg-[#192231] dark:text-gray-300 dark:hover:border-[#9ab0c7] dark:hover:text-[#9ab0c7] dark:focus-visible:outline-blue-300">
                <GitHubIcon aria-hidden="true" className="h-6 w-6" />
              </a>
            )}
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="View LinkedIn Profile" className="flex h-12 w-12 items-center justify-center rounded-xl border border-stone-200 bg-white text-gray-600 transition-colors hover:border-[#426b91] hover:text-[#426b91] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-gray-700 dark:bg-[#192231] dark:text-gray-300 dark:hover:border-[#9ab0c7] dark:hover:text-[#9ab0c7] dark:focus-visible:outline-blue-300">
                <LinkedInIcon aria-hidden="true" className="h-6 w-6" />
              </a>
            )}
          </motion.div>
        </div>
      </div>

      <motion.button
        type="button"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 border-0 bg-transparent p-2 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-300"
        onClick={() => scrollToSection("about")}
      >
        <ArrowDown className="w-6 h-6 text-gray-400 dark:text-gray-500" />
      </motion.button>
    </section>
  );
}
