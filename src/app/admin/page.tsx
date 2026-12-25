"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  FolderGit2, Cpu, LogOut, ExternalLink, CheckCircle2, AlertCircle,
  Inbox, MessageSquareQuote, UserCog, GitBranch, Menu, X, BarChart3,
} from "lucide-react";
import { useTheme } from "../components/ThemeContext";
import { ThemeToggle } from "../components/ThemeToggle";
import ProjectsTab from "./components/ProjectsTab";
import SkillsTab from "./components/SkillsTab";
import TestimonialsTab from "./components/TestimonialsTab";
import MessagesTab from "./components/MessagesTab";
import ProfileTab from "./components/ProfileTab";
import JourneyTab, { JourneyItemData } from "./components/JourneyTab";
import CertificationsTab from "./components/CertificationsTab";
import VisitorAnalyticsTab from "./components/VisitorAnalyticsTab";
import { ProjectItem, SkillItem, MessageItem, TestimonialItem, AlertState, CertificationItem } from "./components/types";

export default function AdminDashboardPage() {
  const router = useRouter();
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<
    "projects" | "skills" | "testimonials" | "certifications" | "messages" | "journey" | "profile" | "visitors"
  >("projects");
  const [loading, setLoading] = useState(true);
  const [authChecking, setAuthChecking] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [certifications, setCertifications] = useState<CertificationItem[]>([]);
  const [journeyItems, setJourneyItems] = useState<JourneyItemData[]>([]);

  const [alert, setAlert] = useState<AlertState | null>(null);

  const fetchData = useCallback(async () => {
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
  }, []);

  useEffect(() => {
    let active = true;

    const checkAuth = async () => {
      try {
        const res = await fetch("/api/auth/check");
        if (!res.ok) {
          if (active) router.replace("/admin/login");
          return;
        }
        if (!active) return;
        setAuthChecking(false);
        void fetchData();
      } catch {
        if (active) router.replace("/admin/login");
      }
    };

    void checkAuth();
    return () => {
      active = false;
    };
  }, [fetchData, router]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" });
      if (!res.ok) throw new Error("Logout request failed.");
      router.replace("/admin/login");
    } catch (error) {
      console.error("Logout failed.", error);
      setIsLoggingOut(false);
      setAlert({ type: "error", text: "Unable to log out. Please try again." });
    }
  };

  const navItems = [
    { key: "projects",       icon: <FolderGit2 className="w-4 h-4 flex-shrink-0" />,        label: "Projects",        count: projects.length },
    { key: "skills",         icon: <Cpu className="w-4 h-4 flex-shrink-0" />,                label: "Skills",          count: skills.length },
    { key: "journey",        icon: <GitBranch className="w-4 h-4 flex-shrink-0" />,          label: "Journey",         count: journeyItems.length },
    { key: "testimonials",   icon: <MessageSquareQuote className="w-4 h-4 flex-shrink-0" />, label: "Testimonials",    count: testimonials.length },
    { key: "certifications", icon: <CheckCircle2 className="w-4 h-4 flex-shrink-0" />,       label: "Certifications",  count: certifications.length },
    { key: "messages",       icon: <Inbox className="w-4 h-4 flex-shrink-0" />,              label: "Messages",        count: null },
    { key: "visitors",       icon: <BarChart3 className="w-4 h-4 flex-shrink-0" />,         label: "Visitors",        count: null },
    { key: "profile",        icon: <UserCog className="w-4 h-4 flex-shrink-0" />,            label: "Profile Settings",count: null },
  ] as const;

  const unreadMessages = messages.filter((m) => !m.read).length;

  const tabActive   = "bg-blue-50 text-[#355875] font-semibold dark:bg-[#202d3f] dark:text-[#d4dfeb]";
  const tabInactive = "text-gray-500 hover:bg-stone-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-[#202d3f] dark:hover:text-white";

  /* ── Sidebar contents ───────────────────────────────────────────────── */
  const Sidebar = ({ onSelect }: { onSelect?: () => void }) => (
    <div className="flex flex-col h-full">

      {/* Logo */}
      <div className="flex items-center px-5 h-16 border-b border-stone-200 dark:border-gray-700 flex-shrink-0">
        <Image
          src={theme === "dark" ? "/brand-logo-dark.svg" : "/brand-logo-light.svg"}
          alt="ahmeddecodes logo"
          width={180}
          height={31}
          sizes="180px"
          className="h-auto w-32 sm:w-[180px] object-contain"
        />
      </div>

      {/* Nav items */}
      <nav aria-label="Admin sections" className="flex-1 overflow-y-auto p-3 flex flex-col gap-1">
        {navItems.map((item) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={activeTab === item.key}
            onClick={() => { setActiveTab(item.key); onSelect?.(); }}
            className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all cursor-pointer ${
              activeTab === item.key ? tabActive : tabInactive
            }`}
          >
            {item.icon}
            <span className="flex-1 text-left">{item.label}</span>
            {item.count !== null && (
              <span className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-full leading-none ${
                activeTab === item.key
                  ? "bg-[#426b91]/15 text-[#355875] dark:bg-[#9ab0c7]/20 dark:text-[#9ab0c7]"
                  : "bg-stone-100 text-gray-500 dark:bg-[#29394e] dark:text-gray-400"
              }`}>
                {item.count}
              </span>
            )}
            {item.key === "messages" && unreadMessages > 0 && (
              <span className="bg-[#426b91] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                {unreadMessages}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className="flex-shrink-0 border-t border-stone-200 dark:border-gray-700 p-3 flex flex-col gap-2">
        {/* Theme toggle + View Site in a row */}
        <div className="flex gap-2">
          <ThemeToggle />
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            aria-label="View portfolio site"
            className="flex-1 text-xs font-medium flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 hover:border-[#9ab0c7] text-gray-600 hover:text-gray-900 bg-white/60 dark:border-gray-700 dark:bg-[#202d3f] dark:text-gray-300 dark:hover:text-white transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Site
          </a>
        </div>

        {/* Logout */}
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          aria-busy={isLoggingOut}
          aria-label="Logout"
          className="w-full text-xs font-medium text-red-600 hover:text-red-700 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 dark:bg-red-950/30 dark:border-red-900/60 dark:text-red-300 dark:hover:bg-red-950/50 transition-all cursor-pointer disabled:cursor-wait disabled:opacity-70"
        >
          {isLoggingOut ? (
            <>
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
              Signing out...
            </>
          ) : (
            <>
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </>
          )}
        </button>
      </div>
    </div>
  );

  /* ── Auth checking splash ───────────────────────────────────────────── */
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

  /* ── Main layout ────────────────────────────────────────────────────── */
  return (
    <div className="admin-shell flex min-h-screen bg-stone-50 text-gray-800 dark:bg-[#111827] dark:text-gray-200">
      {isLoggingOut && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-50/90 px-6 text-center backdrop-blur-sm dark:bg-[#111827]/90"
        >
          <div className="flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xl dark:border-gray-700 dark:bg-[#192231]">
            <span className="h-7 w-7 shrink-0 animate-spin rounded-full border-[3px] border-[#426b91] border-t-transparent dark:border-[#9ab0c7] dark:border-t-transparent" />
            <span className="text-left">
              <span className="block font-semibold text-gray-900 dark:text-white">
                Signing you out
              </span>
              <span className="mt-1 block text-sm text-gray-500 dark:text-gray-400">
                Securing your admin session...
              </span>
            </span>
          </div>
        </div>
      )}

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ── Sidebar ───────────────────────────────────────────────────── */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-60
        border-r border-stone-200 bg-white/90 backdrop-blur-lg
        dark:border-gray-700 dark:bg-[#192231]/90
        transition-transform duration-200
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:flex-shrink-0
      `}>
        <Sidebar onSelect={() => setSidebarOpen(false)} />
      </aside>

      {/* ── Content area ──────────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 min-w-0">

        {/* Mobile top bar (hamburger only) */}
        <div className="lg:hidden sticky top-0 z-20 h-14 flex items-center px-4 border-b border-stone-200 bg-white/90 backdrop-blur-lg dark:border-gray-700 dark:bg-[#192231]/90">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-gray-600 transition-colors hover:bg-stone-100 dark:border-gray-700 dark:bg-[#202d3f] dark:text-gray-300 dark:hover:bg-[#29394e]"
          >
            {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          <Image
            src={theme === "dark" ? "/brand-logo-dark.svg" : "/brand-logo-light.svg"}
            alt="ahmeddecodes logo"
            width={150}
            height={26}
            sizes="150px"
            className="h-auto w-36 object-contain ml-3"
          />
        </div>

        {/* Page content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">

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

          {activeTab === "projects"       && <ProjectsTab       projects={projects}         loading={loading} fetchData={fetchData} setAlert={setAlert} />}
          {activeTab === "skills"         && <SkillsTab         skills={skills}             loading={loading} fetchData={fetchData} setAlert={setAlert} />}
          {activeTab === "journey"        && <JourneyTab        journeyItems={journeyItems} loading={loading} fetchData={fetchData} setAlert={setAlert} />}
          {activeTab === "testimonials"   && <TestimonialsTab   testimonials={testimonials} loading={loading} fetchData={fetchData} setAlert={setAlert} />}
          {activeTab === "certifications" && <CertificationsTab certifications={certifications} loading={loading} fetchData={fetchData} setAlert={setAlert} />}
          {activeTab === "messages"       && <MessagesTab       messages={messages} setMessages={setMessages} loading={loading} setAlert={setAlert} />}
          {activeTab === "visitors"       && <VisitorAnalyticsTab />}
          {activeTab === "profile"        && <ProfileTab        setAlert={setAlert} />}
        </main>
      </div>
    </div>
  );
}
