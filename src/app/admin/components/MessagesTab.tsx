"use client";

import React from "react";
import { Inbox, Mail, MailOpen, Trash2 } from "lucide-react";
import { MessageItem, AlertState } from "./types";

interface MessagesTabProps {
  messages: MessageItem[];
  setMessages: React.Dispatch<React.SetStateAction<MessageItem[]>>;
  loading: boolean;
  setAlert: (alert: AlertState | null) => void;
}

export default function MessagesTab({
  messages,
  setMessages,
  loading,
  setAlert,
}: MessagesTabProps) {
  const cardBg = "bg-white border-gray-200 shadow-sm";
  const textPrimary = "text-gray-900";
  const textMuted = "text-gray-500";
  const emptyBox = "border-gray-300 text-gray-400";

  const handleMarkRead = async (id: string, read: boolean) => {
    try {
      await fetch(`/api/messages/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read }),
      });
      setMessages((prev) => prev.map((m) => (m._id === id ? { ...m, read } : m)));
    } catch (err: any) {
      setAlert({ type: "error", text: err.message });
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!confirm("Delete this message?")) return;
    try {
      const res = await fetch(`/api/messages/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      setMessages((prev) => prev.filter((m) => m._id !== id));
      setAlert({ type: "success", text: "Message deleted." });
    } catch (err: any) {
      setAlert({ type: "error", text: err.message });
    }
  };

  return (
    <div>
      <h2 className={`text-lg font-semibold mb-6 ${textPrimary}`}>
        Contact Messages
        <span className={`ml-2 text-sm font-normal ${textMuted}`}>
          ({messages.length} total, {messages.filter((m) => !m.read).length} unread)
        </span>
      </h2>
      {loading ? (
        <p className={textMuted}>Loading...</p>
      ) : messages.length === 0 ? (
        <div className={`p-12 border border-dashed rounded-2xl text-center ${emptyBox}`}>
          <Inbox className="w-10 h-10 mx-auto mb-3 opacity-30" />
          No messages yet.
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`border rounded-2xl p-5 transition-all ${cardBg} ${
                !msg.read ? "border-indigo-300 bg-indigo-50/50" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm flex-shrink-0 uppercase">
                    {msg.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className={`font-semibold text-sm ${textPrimary}`}>{msg.name}</span>
                      {!msg.read && (
                        <span className="text-[10px] font-bold bg-indigo-100 text-indigo-600 border border-indigo-200 px-2 py-0.5 rounded-full">
                          NEW
                        </span>
                      )}
                      <span className={`text-xs ${textMuted}`}>
                        {new Date(msg.createdAt).toLocaleString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <a href={`mailto:${msg.email}`} className="text-xs text-indigo-600 hover:text-indigo-500 block mb-3 font-medium">
                      {msg.email}
                    </a>
                    {msg.reason && (
                      <p className={`text-xs ${textMuted} mb-2`}>
                        <span className="font-medium">Reason:</span> {msg.reason}
                      </p>
                    )}
                    <p className={`text-sm whitespace-pre-wrap leading-relaxed ${textPrimary}`}>{msg.message}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleMarkRead(msg._id, !msg.read)}
                    title={msg.read ? "Mark unread" : "Mark read"}
                    className="p-2 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all cursor-pointer"
                  >
                    {msg.read ? <Mail className="w-4 h-4" /> : <MailOpen className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => handleDeleteMessage(msg._id)}
                    className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
