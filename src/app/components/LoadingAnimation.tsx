"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useTheme } from "./ThemeContext";
import Image from "next/image";

export function LoadingAnimation() {
  const [isLoading, setIsLoading] = useState(true);
  const { theme } = useTheme();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-white dark:bg-gray-900 flex items-center justify-center"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex flex-col items-center justify-center"
        >
          <Image
            src={theme === "dark" ? "/logo_dark_theme.png" : "/logo_light_theme.png"}
            alt="ahmeddecodes logo"
            width={120}
            height={120}
            sizes="120px"
            className={`object-contain `}
          />
          {/* Brand Name Text */}
          <span
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontWeight: 600,
              display: "inline-block",
            }}
            className="text-lg sm:text-xl tracking-tight"
          >
            <span className="text-gray-900 dark:text-white">ahmed</span>
            <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
              decodes
            </span>
          </span>
        </motion.div>

        <motion.div className="flex gap-2 justify-center">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-3 h-3 bg-gradient-to-r from-purple-600 to-blue-500 dark:bg-white rounded-full"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
