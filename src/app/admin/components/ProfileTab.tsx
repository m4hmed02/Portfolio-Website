"use client";

import React, { useState, useEffect } from "react";
import { Lock, Globe, Mail, MessageCircle, Github, Linkedin, MapPin, Save, ShieldCheck } from "lucide-react";
import { AlertState } from "./types";

interface ProfileTabProps {
  setAlert: (alert: AlertState | null) => void;
}

export default function ProfileTab({ setAlert }: ProfileTabProps) {
  // Credentials Form State
  const [credForm, setCredForm] = useState({
    newUsername: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [credLoading, setCredLoading] = useState(false);

  // Social Profile Form State
  const [profileForm, setProfileForm] = useState({
    email: "",
    whatsapp: "",
    github: "",
    linkedin: "",
    location: "",
    resumeUrl: "",
  });
  const [profileLoading, setProfileLoading] = useState(false);
  const [initialFetching, setInitialFetching] = useState(true);

  const cardBg = "bg-white border-gray-200 shadow-sm";
  const inputCls =
    "w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-indigo-600";
  const labelCls = "block text-xs font-semibold uppercase mb-1.5 text-gray-500";
  const textPrimary = "text-gray-900";
  const textMuted = "text-gray-500";

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setInitialFetching(true);
    try {
      const res = await fetch("/api/profile");
      if (res.ok) {
        const data = await res.json();
        setProfileForm({
          email: data.email || "",
          whatsapp: data.whatsapp || "",
          github: data.github || "",
          linkedin: data.linkedin || "",
          location: data.location || "",
          resumeUrl: data.resumeUrl || "",
        });
      }
    } catch (err) {
      console.error("Failed to load profile settings", err);
    } finally {
      setInitialFetching(false);
    }
  };

  const handleUpdateCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);

    if (credForm.newPassword && credForm.newPassword !== credForm.confirmPassword) {
      setAlert({ type: "error", text: "New passwords do not match." });
      return;
    }

    setCredLoading(true);
    try {
      const res = await fetch("/api/auth/credentials", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          newUsername: credForm.newUsername,
          currentPassword: credForm.currentPassword,
          newPassword: credForm.newPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update credentials");

      setAlert({ type: "success", text: "Admin credentials updated successfully!" });
      setCredForm({
        newUsername: "",
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err: any) {
      setAlert({ type: "error", text: err.message });
    } finally {
      setCredLoading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    setProfileLoading(true);

    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profileForm),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update profile");

      setAlert({ type: "success", text: "Social media profile links updated successfully!" });
    } catch (err: any) {
      setAlert({ type: "error", text: err.message });
    } finally {
      setProfileLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* ── Admin Credentials Section ── */}
      <div className={`lg:col-span-6 border rounded-2xl p-6 h-fit ${cardBg}`}>
        <h2 className={`text-lg font-semibold mb-6 flex items-center gap-2 ${textPrimary}`}>
          <ShieldCheck className="w-5 h-5 text-indigo-600" />
          Admin Credentials
        </h2>

        <form onSubmit={handleUpdateCredentials} className="space-y-4">
          <div>
            <label className={labelCls}>New Username (optional)</label>
            <input
              type="text"
              value={credForm.newUsername}
              onChange={(e) => setCredForm({ ...credForm, newUsername: e.target.value })}
              placeholder="Leave blank to keep current username"
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>Current Password</label>
            <input
              type="password"
              value={credForm.currentPassword}
              onChange={(e) => setCredForm({ ...credForm, currentPassword: e.target.value })}
              placeholder="Enter current password if changing password"
              className={inputCls}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>New Password</label>
              <input
                type="password"
                value={credForm.newPassword}
                onChange={(e) => setCredForm({ ...credForm, newPassword: e.target.value })}
                placeholder="New password (min 6 chars)"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Confirm New Password</label>
              <input
                type="password"
                value={credForm.confirmPassword}
                onChange={(e) => setCredForm({ ...credForm, confirmPassword: e.target.value })}
                placeholder="Confirm new password"
                className={inputCls}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={credLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2.5 px-4 rounded-xl transition-all cursor-pointer shadow-sm flex items-center justify-center gap-2 mt-4 disabled:opacity-60"
          >
            {credLoading ? (
              <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
            ) : (
              <>
                <Lock className="w-4 h-4" />
                Update Credentials
              </>
            )}
          </button>
        </form>
      </div>

      {/* ── Social Profile Links Section ── */}
      <div className={`lg:col-span-6 border rounded-2xl p-6 h-fit ${cardBg}`}>
        <h2 className={`text-lg font-semibold mb-6 flex items-center gap-2 ${textPrimary}`}>
          <Globe className="w-5 h-5 text-indigo-600" />
          Social &amp; Contact Profile Links
        </h2>

        {initialFetching ? (
          <p className={textMuted}>Loading profile settings...</p>
        ) : (
          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div>
              <label className={labelCls}>
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-indigo-600" /> Email Address
                </span>
              </label>
              <input
                type="email"
                required
                value={profileForm.email}
                onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                placeholder="e.g. your.email@gmail.com"
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>
                <span className="flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5 text-indigo-600" /> WhatsApp Number / Link
                </span>
              </label>
              <input
                type="text"
                required
                value={profileForm.whatsapp}
                onChange={(e) => setProfileForm({ ...profileForm, whatsapp: e.target.value })}
                placeholder="e.g. 923115168949"
                className={inputCls}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>
                  <span className="flex items-center gap-1.5">
                    <Github className="w-3.5 h-3.5 text-indigo-600" /> GitHub URL
                  </span>
                </label>
                <input
                  type="url"
                  required
                  value={profileForm.github}
                  onChange={(e) => setProfileForm({ ...profileForm, github: e.target.value })}
                  placeholder="https://github.com/name"
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>
                  <span className="flex items-center gap-1.5">
                    <Linkedin className="w-3.5 h-3.5 text-indigo-600" /> LinkedIn URL
                  </span>
                </label>
                <input
                  type="url"
                  required
                  value={profileForm.linkedin}
                  onChange={(e) => setProfileForm({ ...profileForm, linkedin: e.target.value })}
                  placeholder="https://linkedin.com/in/name"
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-indigo-600" /> Location
                </span>
              </label>
              <input
                type="text"
                required
                value={profileForm.location}
                onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                placeholder="e.g. Pakistan"
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>
                <span className="flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-indigo-600" /> CV / Resume Link (Google Drive)
                </span>
              </label>
              <input
                type="url"
                value={profileForm.resumeUrl}
                onChange={(e) => setProfileForm({ ...profileForm, resumeUrl: e.target.value })}
                placeholder="https://drive.google.com/..."
                className={inputCls}
              />
            </div>

            <button
              type="submit"
              disabled={profileLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2.5 px-4 rounded-xl transition-all cursor-pointer shadow-sm flex items-center justify-center gap-2 mt-4 disabled:opacity-60"
            >
              {profileLoading ? (
                <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Social Links
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
