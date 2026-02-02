"use client";

import { motion } from "framer-motion";
import { TimeCounter } from "@/components/TimeCounter";
import { Timeline } from "@/components/Timeline";
import { START_DATE } from "@/lib/data";
import { Heart } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-rose-50 to-white selection:bg-rose-200">

      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 w-64 h-64 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        />
        <motion.div
          animate={{
            y: [0, 30, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-20 left-1/3 w-96 h-96 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 flex flex-col items-center py-12 md:py-20">

        {/* Header Section */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-20"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="text-rose-500 fill-rose-500 animate-pulse" size={32} />
          </div>
          <h1 className="text-5xl md:text-7xl font-handwriting text-slate-800 mb-6 drop-shadow-sm">
            Notre Histoire d&apos;Amour
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            Chaque seconde passée avec toi est un cadeau. Voici le récit de nos plus beaux moments.
          </p>
        </motion.header>

        {/* Time Counter Section */}
        <motion.section
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16 md:mb-24 w-full flex justify-center"
        >
          <TimeCounter startDate={START_DATE} />
        </motion.section>

        {/* Timeline Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="w-full"
        >
          <Timeline />
        </motion.section>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-20 text-center pb-8 opacity-60 hover:opacity-100 transition-opacity"
        >
          <p className="font-handwriting text-2xl text-slate-500">
            Fait avec amour ❤️
          </p>
          <p className="text-sm md:text-base text-slate-500 mt-2 font-handwriting">
            J&apos;aimerais passer de plus beaux moments avec toi toute ma vie. Je t&apos;aime mon amour
          </p>
        </motion.footer>

      </div>
    </main>
  );
}
