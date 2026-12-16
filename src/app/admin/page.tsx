"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  FolderGit2, Cpu, LogOut, ExternalLink, CheckCircle2, AlertCircle,
  Inbox, MessageSquareQuote, UserCog, GitBranch,
} from "lucide-react";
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

  const tabActive = "border-indigo-600 text-indigo-600 font-semibold";
  const tabInactive = "border-transparent text-gray-500 hover:text-gray-800";

  if (authChecking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center text-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <span className="font-medium text-sm">Verifying admin session...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 pb-16">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-lg border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/logo_light_theme.png" alt="Logo" width={45} height={45} priority className="object-contain" />
            <span style={{ fontFamily: "var(--font-inter), sans-serif", fontWeight: 600 }} className="text-lg sm:text-xl tracking-tight">
              <span className="text-gray-900">ahmed</span>
              <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">decodes</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" target="_blank" rel="noreferrer"
              className="text-xs font-medium flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 hover:border-gray-300 text-gray-600 hover:text-gray-900 bg-white transition-all shadow-sm">
              View Site <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button onClick={handleLogout}
              className="text-xs font-medium text-red-600 hover:text-red-700 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 transition-all cursor-pointer">
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Alert banner */}
        {alert && (
          <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 text-sm font-medium ${
            alert.type === "success"
              ? "bg-emerald-50 border border-emerald-200 text-emerald-700"
              : "bg-red-50 border border-red-200 text-red-700"
          }`}>
            {alert.type === "success"
              ? <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
            <span>{alert.text}</span>
            <button onClick={() => setAlert(null)} className="ml-auto opacity-60 hover:opacity-100">✕</button>
          </div>
        )}

        {/* Tabs navigation */}
        <div className="flex border-b border-gray-200 mb-8 gap-1 overflow-x-auto">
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
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`pb-4 px-3 font-medium text-sm flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer border-b-2 ${
                activeTab === tab.key ? tabActive : tabInactive
              }`}>
              {tab.icon} {tab.label}
              {tab.key === "messages" && messages.filter((m) => !m.read).length > 0 && (
                <span className="bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                  {messages.filter((m) => !m.read).length}
                </span>
              )}
            </button>
          ))}
        </div>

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
