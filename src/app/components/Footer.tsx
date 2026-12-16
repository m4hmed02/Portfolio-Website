"use client";

import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { useTheme } from "./ThemeContext";
import Image from "next/image";
import { useEffect, useState } from "react";
import { getPublicProfile } from "@/lib/profile-client";

export function Footer() {
  const { theme } = useTheme();
  const [profile, setProfile] = useState({
    email: "2704muhammadahmed@gmail.com",
    whatsapp: "923115168949",
    github: "https://github.com/m4hmed02",
    linkedin: "https://www.linkedin.com/in/dev-mahmed/",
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

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left flex flex-col items-center md:items-start gap-3">
              <a className="flex items-center" aria-label="Home">
                <Image
                  src={"/logo_dark_theme.png"}
                  alt="ahmeddecodes logo"
                  width={50}
                  height={50}
                  sizes="50px"
                  className={`object-contain`}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontWeight: 600,
                    display: "inline-block",
                  }}
                  className="text-lg sm:text-xl tracking-tight"
                >
                  <span className="text-white">ahmed</span>
                  <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
                    decodes
                  </span>
                </span>
              </a>
              <div>
                <h3 className="text-2xl font-bold mb-1" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  Muhammad Ahmed
                </h3>
                <p className="text-gray-400 text-sm">Full-Stack Android & MERN Developer</p>
              </div>
            </div>

            <div className="flex gap-6">
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="w-10 h-10 bg-gray-800 dark:bg-gray-900 rounded-full flex items-center justify-center hover:bg-gray-700 dark:hover:bg-gray-800 transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              )}
              {profile.whatsapp && (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 dark:bg-gray-900 rounded-full flex items-center justify-center hover:bg-gray-700 dark:hover:bg-gray-800 transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              )}
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 dark:bg-gray-900 rounded-full flex items-center justify-center hover:bg-gray-700 dark:hover:bg-gray-800 transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
              )}
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 dark:bg-gray-900 rounded-full flex items-center justify-center hover:bg-gray-700 dark:hover:bg-gray-800 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          <div className="border-t border-gray-800 dark:border-gray-900 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
              © {new Date().getFullYear()} Muhammad Ahmed. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}