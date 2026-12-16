"use client";

import { motion } from "motion/react";
import { ArrowDown, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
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
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200/30 dark:bg-blue-900/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-200/30 dark:bg-blue-900/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-200 dark:to-white bg-clip-text text-transparent" style={{ fontFamily: "var(--font-playfair), serif" }}>
              Muhammad Ahmed<br />
              <span className="text-3xl md:text-5xl text-blue-600 dark:text-blue-400">Android & MERN Developer</span>
            </h1>
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-4 h-20 flex items-center justify-center"
          >
            <TypeAnimation
              sequence={[
                'Native Android App Developer',
                2000,
                'MERN Stack Web Developer',
                2000,
                'Kotlin & Java Mobile App Developer',
                2000,
                'Full Stack Engineer',
                2000,
                'Backend Developer',
                2000,
              ]}
              wrapper="p"
              speed={50}
              className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300"
              style={{ fontFamily: "var(--font-inter), sans-serif", fontWeight: 600, display: 'inline-block' }}
              repeat={Infinity}
            />
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
              Crafting scalable mobile and full-stack applications with modern technologies. As a dedicated Native Android expert and MERN Stack Developer, I specialize in Kotlin, Java, MongoDB, Express.js, React, and Node.js.
            </p>
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-4 justify-center mb-12"
          >
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
              className="px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full hover:bg-gray-800 dark:hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-300"
              style={{ fontFamily: "var(--font-inter), sans-serif", fontWeight: 600 }}
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("projects");
              }}
              className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-full hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 border-2 border-gray-200 dark:border-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-300"
              style={{ fontFamily: "var(--font-inter), sans-serif", fontWeight: 600 }}
            >
              View Projects
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex gap-6 justify-center"
          >
            {profile.email && (
              <a href={`mailto:${profile.email}`} aria-label="Send Email" className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:shadow-lg transition-all duration-300">
                <Mail className="w-5 h-5" />
              </a>
            )}
            {profile.whatsapp && (
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:shadow-lg transition-all duration-300">
                <MessageCircle className="w-5 h-5" />
              </a>
            )}
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="View GitHub Profile" className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:shadow-lg transition-all duration-300">
                <Github className="w-5 h-5" />
              </a>
            )}
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="View LinkedIn Profile" className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:shadow-lg transition-all duration-300">
                <Linkedin className="w-5 h-5" />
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
        transition={{ duration: 0.6, delay: 1, repeat: Infinity, repeatType: "reverse", repeatDelay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 border-0 bg-transparent p-2 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-300"
        onClick={() => scrollToSection("about")}
      >
        <ArrowDown className="w-6 h-6 text-gray-400 dark:text-gray-500" />
      </motion.button>
    </section>
  );
}
