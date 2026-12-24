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
            src={theme === "dark" ? "/brand-logo-dark.svg" : "/brand-logo-light.svg"}
            alt="ahmeddecodes logo"
            width={250}
            height={43}
            sizes="250px"
            className="object-contain"
          />
        </motion.div>

        <motion.div className="flex gap-2 justify-center">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-blue-700 dark:bg-blue-300 rounded-full"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
