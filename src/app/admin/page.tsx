"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  FolderGit2, Cpu, LogOut, ExternalLink, CheckCircle2, AlertCircle,
  Inbox, MessageSquareQuote, UserCog, GitBranch, Moon, Sun,
} from "lucide-react";
import { useTheme } from "../components/ThemeContext";
import ProjectsTab from "./components/ProjectsTab";
import SkillsTab from "./components/SkillsTab";
import TestimonialsTab from "./components/TestimonialsTab";
import MessagesTab from "./components/MessagesTab";
import ProfileTab from "./components/ProfileTab";
import JourneyTab, { JourneyItemData } from "./components/JourneyTab";
import CertificationsTab from "./components/CertificationsTab";
import { ProjectItem, SkillItem, MessageItem, TestimonialItem, AlertState, CertificationItem } from "./components/types";

export default function AdminDashboardPage() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<
    "projects" | "skills" | "testimonials" | "certifications" | "messages" | "journey" | "profile"
  >("projects");
  const [loading, setLoading] = useState(true);
  const [authChecking, setAuthChecking] = useState(true);

  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [certifications, setCertifications] = useState<CertificationItem[]>([]);
  const [journeyItems, setJourneyItems] = useState<JourneyItemData[]>([]);

  const [alert, setAlert] = useState<AlertState | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth/check");
      if (!res.ok) { router.push("/admin/login"); return; }
      setAuthChecking(false);
      fetchData();
    } catch {
      router.push("/admin/login");
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [projRes, skillRes, msgRes, testRes, journeyRes, certRes] = await Promise.all([
        fetch("/api/projects"),
        fetch("/api/skills"),
        fetch("/api/messages"),
        fetch("/api/testimonials"),
        fetch("/api/journey"),
        fetch("/api/certifications"),
      ]);
      if (projRes.ok) setProjects(await projRes.json());
      if (skillRes.ok) setSkills(await skillRes.json());
      if (msgRes.ok) setMessages(await msgRes.json());
      if (testRes.ok) setTestimonials(await testRes.json());
      if (journeyRes.ok) setJourneyItems(await journeyRes.json());
      if (certRes.ok) setCertifications(await certRes.json());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  };

  const tabActive =
    "bg-blue-50 text-[#355875] font-semibold shadow-sm dark:bg-[#202d3f] dark:text-[#d4dfeb]";
  const tabInactive =
    "text-gray-500 hover:bg-stone-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-[#202d3f] dark:hover:text-white";

  if (authChecking) {
    return (
      <div className="admin-shell flex min-h-screen items-center justify-center bg-stone-50 text-gray-800 dark:bg-[#111827] dark:text-gray-200">
        <div className="flex items-center gap-3">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#426b91] border-t-transparent" />
          <span className="font-medium text-sm">Verifying admin session...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell min-h-screen bg-stone-50 pb-16 text-gray-800 dark:bg-[#111827] dark:text-gray-200">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 shadow-sm backdrop-blur-lg dark:border-gray-700 dark:bg-[#192231]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex min-w-0 items-center">
            <Image
              src={theme === "dark" ? "/brand-logo-dark.svg" : "/brand-logo-light.svg"}
              alt="ahmeddecodes logo"
              width={180}
              height={31}
              sizes="180px"
              className="h-auto w-32 flex-none object-contain sm:w-[180px]"
            />
          </div>
          <div className="flex flex-none items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-gray-600 transition-colors hover:bg-stone-100 dark:border-gray-700 dark:bg-[#202d3f] dark:text-gray-300 dark:hover:bg-[#29394e]"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a href="/" target="_blank" rel="noreferrer"
              aria-label="View portfolio site"
              className="text-xs font-medium flex items-center justify-center gap-1.5 px-2.5 py-2 sm:px-3 sm:py-1.5 rounded-lg border border-stone-200 hover:border-[#9ab0c7] text-gray-600 hover:text-gray-900 bg-white dark:border-gray-700 dark:bg-[#192231] dark:text-gray-300 dark:hover:text-white transition-all shadow-sm">
              <span className="hidden sm:inline">View Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button onClick={handleLogout} aria-label="Logout"
              className="text-xs font-medium text-red-600 hover:text-red-700 flex items-center justify-center gap-1.5 px-2.5 py-2 sm:px-3 sm:py-1.5 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 dark:bg-red-950/30 dark:border-red-900/60 dark:text-red-300 dark:hover:bg-red-950/50 transition-all cursor-pointer">
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Alert banner */}
        {alert && (
          <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 text-sm font-medium ${
            alert.type === "success"
            ? "bg-emerald-50 border border-emerald-200 text-emerald-700 dark:bg-emerald-950/30 dark:border-emerald-900/60 dark:text-emerald-300"
            : "bg-red-50 border border-red-200 text-red-700 dark:bg-red-950/30 dark:border-red-900/60 dark:text-red-300"
          }`}>
            {alert.type === "success"
              ? <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
            <span>{alert.text}</span>
            <button onClick={() => setAlert(null)} className="ml-auto opacity-60 hover:opacity-100">✕</button>
          </div>
        )}

        {/* Tabs navigation */}
        <nav aria-label="Admin sections" className="mb-8 flex gap-1 overflow-x-auto rounded-2xl border border-stone-200 bg-white p-2 shadow-sm dark:border-gray-700 dark:bg-[#192231]">
          {(
            [
              { key: "projects",     icon: <FolderGit2 className="w-4 h-4" />,       label: `Projects (${projects.length})` },
              { key: "skills",       icon: <Cpu className="w-4 h-4" />,               label: `Skills (${skills.length})` },
              { key: "journey",      icon: <GitBranch className="w-4 h-4" />,         label: `Journey (${journeyItems.length})` },
              { key: "testimonials", icon: <MessageSquareQuote className="w-4 h-4" />,label: `Testimonials (${testimonials.length})` },
              { key: "certifications", icon: <CheckCircle2 className="w-4 h-4" />,    label: `Certifications (${certifications.length})` },
              { key: "messages",     icon: <Inbox className="w-4 h-4" />,             label: "Messages" },
              { key: "profile",      icon: <UserCog className="w-4 h-4" />,           label: "Profile Settings" },
            ] as const
          ).map((tab) => (
          <button key={tab.key} aria-pressed={activeTab === tab.key} onClick={() => setActiveTab(tab.key)}
            className={`rounded-xl px-3 py-2.5 font-medium text-sm flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
                activeTab === tab.key ? tabActive : tabInactive
              }`}>
              {tab.icon} {tab.label}
              {tab.key === "messages" && messages.filter((m) => !m.read).length > 0 && (
                <span className="bg-[#426b91] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                  {messages.filter((m) => !m.read).length}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Tab content */}
        {activeTab === "projects" && (
          <ProjectsTab projects={projects} loading={loading} fetchData={fetchData} setAlert={setAlert} />
        )}
        {activeTab === "skills" && (
          <SkillsTab skills={skills} loading={loading} fetchData={fetchData} setAlert={setAlert} />
        )}
        {activeTab === "journey" && (
          <JourneyTab journeyItems={journeyItems} loading={loading} fetchData={fetchData} setAlert={setAlert} />
        )}
        {activeTab === "testimonials" && (
          <TestimonialsTab testimonials={testimonials} loading={loading} fetchData={fetchData} setAlert={setAlert} />
        )}
        {activeTab === "certifications" && (
          <CertificationsTab certifications={certifications} loading={loading} fetchData={fetchData} setAlert={setAlert} />
        )}
        {activeTab === "messages" && (
          <MessagesTab messages={messages} setMessages={setMessages} loading={loading} setAlert={setAlert} />
        )}
        {activeTab === "profile" && (
          <ProfileTab setAlert={setAlert} />
        )}
      </main>
    </div>
  );
}
