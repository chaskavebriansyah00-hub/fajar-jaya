
'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[#FFF8F1]"
        >
          {/* Background glow */}
          <div className="absolute h-[320px] w-[320px] rounded-full bg-orange-300/20 blur-[100px]" />

          {/* Floating particles */}
          {Array.from({ length: 24 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-orange-500"
              style={{
                width: `${3 + (i % 4)}px`,
                height: `${3 + (i % 4)}px`,
                left: `${10 + ((i * 37) % 80)}%`,
                top: `${10 + ((i * 53) % 80)}%`,
              }}
              animate={{
                y: [0, -35, 0],
                x: [0, i % 2 === 0 ? 20 : -20, 0],
                opacity: [0.15, 0.8, 0.15],
                scale: [0.7, 1.3, 0.7],
              }}
              transition={{
                duration: 1.5 + (i % 4) * 0.4,
                repeat: Infinity,
                delay: i * 0.08,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Main animation */}
          <div className="relative flex h-44 w-44 items-center justify-center">

            {/* Outer ring */}
            <motion.div
              className="absolute inset-0 rounded-full border-[3px] border-orange-200"
              animate={{ rotate: 360 }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            {/* Orange rotating ring */}
            <motion.div
              className="absolute inset-3 rounded-full border-[5px] border-transparent border-t-orange-500 border-r-orange-400"
              animate={{ rotate: 360 }}
              transition={{
                duration: 1.3,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            {/* Golden rotating ring */}
            <motion.div
              className="absolute inset-7 rounded-full border-[5px] border-transparent border-b-amber-400 border-l-orange-300"
              animate={{ rotate: -360 }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            {/* Inner glow */}
            <motion.div
              className="absolute h-20 w-20 rounded-full bg-gradient-to-br from-yellow-300 via-orange-400 to-orange-600 shadow-[0_0_55px_rgba(249,115,22,0.45)]"
              animate={{
                scale: [0.8, 1.12, 0.8],
                rotate: [0, 180, 360],
                borderRadius: ['50%', '38%', '50%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* Center light */}
            <motion.div
              className="absolute h-5 w-5 rounded-full bg-white shadow-[0_0_25px_white]"
              animate={{
                scale: [0.7, 1.4, 0.7],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>

          {/* Loading text */}
          <motion.div
            className="relative mt-10 flex flex-col items-center gap-3"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-center text-sm font-bold tracking-[0.18em] text-orange-700 sm:text-base">
              LAYANAN TERBAIK SEGERA HADIR
            </h2>

            <motion.p
              className="text-[10px] font-medium tracking-[0.25em] text-orange-400"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              MOHON TUNGGU SEBENTAR...
            </motion.p>
          </motion.div>

          {/* Loading progress */}
          <div className="absolute bottom-20 w-40">
            <div className="h-[4px] overflow-hidden rounded-full bg-orange-100">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-orange-600"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{
                  duration: 2.5,
                  ease: 'easeInOut',
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
