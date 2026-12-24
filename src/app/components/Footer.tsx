"use client";

import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import Image from "next/image";
import { useEffect, useState } from "react";
import { getPublicProfile } from "@/lib/profile-client";

export function Footer() {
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
    <footer className="bg-[#17202d] dark:bg-[#0d1420] text-white py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left flex flex-col items-center md:items-start gap-3">
              <a className="flex items-center" aria-label="Home">
                <Image
                  src="/brand-logo-dark.svg"
                  alt=""
                  width={180}
                  height={31}
                  sizes="180px"
                  className="object-contain"
                />
              </a>
              <div>
                <h3 className="text-2xl font-bold mb-1" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
                  Muhammad Ahmed
                </h3>
                <p
                  className="text-[#9ab0c7] text-sm font-medium"
                  style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                >
                  Turning Business Challenges into Digital Solutions
                </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-700 bg-[#1e2938] text-gray-300 transition-colors hover:border-[#9ab0c7] hover:text-[#9ab0c7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                  aria-label="Send Email"
                >
                  <EmailIcon aria-hidden="true" className="h-6 w-6" />
                </a>
              )}
              {profile.whatsapp && (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-700 bg-[#1e2938] text-gray-300 transition-colors hover:border-[#9ab0c7] hover:text-[#9ab0c7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                  aria-label="Chat on WhatsApp"
                >
                  <WhatsAppIcon aria-hidden="true" className="h-6 w-6" />
                </a>
              )}
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-700 bg-[#1e2938] text-gray-300 transition-colors hover:border-[#9ab0c7] hover:text-[#9ab0c7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                  aria-label="View GitHub Profile"
                >
                  <GitHubIcon aria-hidden="true" className="h-6 w-6" />
                </a>
              )}
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-700 bg-[#1e2938] text-gray-300 transition-colors hover:border-[#9ab0c7] hover:text-[#9ab0c7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                  aria-label="View LinkedIn Profile"
                >
                  <LinkedInIcon aria-hidden="true" className="h-6 w-6" />
                </a>
              )}
            </div>
          </div>

          <div className="border-t border-gray-800 dark:border-gray-900 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
              © {new Date().getFullYear()} ahmeddecodes. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}