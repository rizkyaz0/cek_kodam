"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Khodam } from "@/data/khodamPool";

interface ResultCardProps {
  result: Khodam;
}

export function ResultCard({ result }: ResultCardProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-start text-center px-6 pt-8 pb-6 gap-5 overflow-y-auto">

      {/* ── Label ── */}
      <motion.p
        className="text-xs font-mono tracking-[0.2em] uppercase"
        style={{ color: "#00ffaa", textShadow: "0 0 10px #00ffaa" }}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        ⚡ Khodam Terdeteksi ⚡
      </motion.p>

      {/* ── Name with spring pop ── */}
      <motion.h2
        className="text-3xl md:text-4xl xl:text-5xl font-black uppercase leading-tight"
        style={{
          color: "#ff3cac",
          textShadow: "0 0 20px #ff3cac, 0 0 60px rgba(255,60,172,0.35)",
        }}
        initial={{ opacity: 0, scale: 0.4, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 8, stiffness: 220, mass: 0.7 }}
      >
        {result.name}
      </motion.h2>

      {/* ── Meme image with spin-in ── */}
      <motion.div
        className="relative flex-shrink-0 rounded-2xl overflow-hidden"
        style={{
          width: "clamp(160px, 40vw, 260px)",
          height: "clamp(160px, 40vw, 260px)",
          boxShadow:
            "0 0 0 2px rgba(255,60,172,0.5), 0 0 50px rgba(255,60,172,0.25), 0 0 100px rgba(255,60,172,0.1)",
        }}
        initial={{ opacity: 0, scale: 0.2, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{
          type: "spring",
          damping: 10,
          stiffness: 180,
          delay: 0.15,
        }}
      >
        <Image
          src={result.image}
          alt={result.name}
          fill
          sizes="260px"
          className="object-cover"
        />
        {/* Gloss */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 55%)",
          }}
        />
      </motion.div>

      {/* ── Description ── */}
      <motion.p
        className="text-sm md:text-base leading-relaxed font-medium rounded-xl px-4 py-3"
        style={{
          color: "#99aabb",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.07)",
          maxWidth: "36ch",
        }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        {result.description}
      </motion.p>
    </div>
  );
}
