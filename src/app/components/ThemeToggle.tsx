"use client";

import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeContext";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileTap={{ scale: 0.94 }}
      aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
      aria-pressed={theme === "dark"}
      className="relative inline-flex h-9 w-14 shrink-0 items-center rounded-full border border-stone-300 bg-stone-200 p-1 shadow-inner transition-colors duration-300 hover:bg-stone-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-gray-700 dark:bg-[#111827] dark:hover:bg-[#202d3f] dark:focus-visible:outline-blue-300"
    >
      <motion.span
        animate={{ x: theme === "dark" ? 18 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
        className="absolute left-1 top-1 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#426b91] shadow-md ring-1 ring-black/5 transition-colors dark:bg-[#426b91] dark:text-amber-200"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ opacity: 0, rotate: -70, scale: 0.65 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 70, scale: 0.65 }}
            transition={{ duration: 0.16 }}
          >
            {theme === "light" ? (
              <Moon aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Sun aria-hidden="true" className="h-4 w-4" />
            )}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </motion.button>
  );
}
