"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Webcam from "react-webcam";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { WebcamScanner } from "@/components/WebcamScanner";
import { ResultCard } from "@/components/ResultCard";
import { khodamPool, type Khodam } from "@/data/khodamPool";
import { TermsModal } from "@/components/TermsModal";

// ─────────────────────────────────────────────────────────────────────────────
type AppState = "idle" | "scanning" | "result";
// ─────────────────────────────────────────────────────────────────────────────

export default function ScannerKhodamPage() {
  const [hasAgreed, setHasAgreed] = useState(false);
  const [appState, setAppState] = useState<AppState>("idle");
  const [result, setResult] = useState<Khodam | null>(null);
  const [progress, setProgress] = useState(0);
  const [shaking, setShaking] = useState(false);
  const [flashing, setFlashing] = useState(false);

  const webcamRef = useRef<Webcam>(null);
  const bgmAudioRef  = useRef<HTMLAudioElement | null>(null);
  const scanAudioRef = useRef<HTMLAudioElement | null>(null);
  const resultAudioRef = useRef<HTMLAudioElement | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Init audio elements once ──────────────────────────────────────────────
  useEffect(() => {
    bgmAudioRef.current = new Audio("/sounds/bgm.mp3");
    bgmAudioRef.current.loop = true;
    bgmAudioRef.current.volume = 0.45;

    scanAudioRef.current = new Audio(
      "/sounds/loading-lost-connection-green-screen-with-sound-effect-2_K8HORkT.mp3"
    );
    scanAudioRef.current.loop = true;
    resultAudioRef.current = new Audio();

    return () => {
      bgmAudioRef.current?.pause();
      scanAudioRef.current?.pause();
      resultAudioRef.current?.pause();
    };
  }, []);

  // ── BGM: play on idle (after user agreed), pause otherwise ───────────────
  useEffect(() => {
    if (!hasAgreed) return;
    if (appState === "idle") {
      bgmAudioRef.current?.play().catch(() => null);
    } else {
      bgmAudioRef.current?.pause();
    }
  }, [appState, hasAgreed]);

  // ── Scanning BGM: play only when scanning ─────────────────────────────────
  useEffect(() => {
    if (appState === "scanning") {
      if (scanAudioRef.current) {
        scanAudioRef.current.currentTime = 0;
        scanAudioRef.current.play().catch(() => null);
      }
    } else {
      if (scanAudioRef.current) {
        scanAudioRef.current.pause();
        scanAudioRef.current.currentTime = 0;
      }
    }
  }, [appState]);

  // ── Result sound: play immediately on result ──────────────────────────────
  useEffect(() => {
    if (result && resultAudioRef.current) {
      resultAudioRef.current.src = result.sound;
      resultAudioRef.current.currentTime = 0;
      resultAudioRef.current.play().catch(() => null);
    }
  }, [result]);

  // ── Cleanup timers on unmount ─────────────────────────────────────────────
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // ── Start scanning ────────────────────────────────────────────────────────
  const startScanning = useCallback(() => {
    setResult(null);
    setProgress(0);
    setAppState("scanning");

    intervalRef.current = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(intervalRef.current!);
          return 100;
        }
        return p + 3.5;
      });
    }, 125);

    timeoutRef.current = setTimeout(() => {
      clearInterval(intervalRef.current!);
      const picked = khodamPool[Math.floor(Math.random() * khodamPool.length)];
      setResult(picked);
      setAppState("result");
      // Screen shake
      setShaking(true);
      setTimeout(() => setShaking(false), 650);
      // White flashbang
      setFlashing(true);
      setTimeout(() => setFlashing(false), 550);
    }, 3600);
  }, []);

  // ── Reset ─────────────────────────────────────────────────────────────────
  const reset = useCallback(() => {
    setResult(null);
    setProgress(0);
    setAppState("idle");
  }, []);

  // ── Handle terms agreement + start BGM ─────────────────────────────────────
  const handleAgree = useCallback(() => {
    setHasAgreed(true);
    // BGM will auto-start via the useEffect above once hasAgreed = true
  }, []);

  const isScanning = appState === "scanning";
  const isResult = appState === "result";
  const isIdle = appState === "idle";

  return (
    <>
      {/* ── Terms Modal (shown until user agrees) ── */}
      {!hasAgreed && <TermsModal onAgree={handleAgree} />}

      {/* ── White Flashbang Overlay ── */}
      <AnimatePresence>
        {flashing && (
          <motion.div
            key="flash"
            className="fixed inset-0 pointer-events-none z-[9999]"
            style={{ background: "#ffffff" }}
            initial={{ opacity: 0.92 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>

      <main
        className={`page-root ${shaking ? "screen-shake" : ""}`}
        style={{ background: "#07080f", minHeight: "100vh" }}
      >
      {/* ═══════════════ HEADER ═══════════════ */}
      <motion.header
        className="pt-10 pb-4 px-6 text-center"
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="neon-label text-xs mb-1">
          ⚡ Paranormal AI Division — System Online ⚡
        </p>
        <h1 className="gradient-title text-4xl md:text-5xl xl:text-6xl font-black uppercase tracking-tight leading-none">
          Scanner Khodam
        </h1>
        <p className="text-sm mt-1 font-medium" style={{ color: "#3d4f70" }}>
          Deteksi aura &amp; entitas tersembunyi · Powered by Teknologi Sableng™
        </p>
      </motion.header>

      {/* ═══════════════ BENTO GRID ═══════════════ */}
      <div className="bento-container px-5 md:px-8 pb-10">
        <div className="bento-grid">

          {/* ── HERO: Kamera / Hasil ── */}
          <motion.div
            className="bento-hero bento-card"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ boxShadow: "0 0 0 1px rgba(0,255,170,0.25), 0 12px 60px rgba(0,0,0,0.6), 0 0 80px rgba(0,255,170,0.06)" }}
          >
            {/* Webcam selalu render (idle + scanning), hanya hilang saat result */}
            <AnimatePresence mode="wait">
              {!isResult ? (
                <motion.div
                  key="camera"
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <WebcamScanner webcamRef={webcamRef} isScanning={isScanning} />

                  {/* Idle overlay prompt */}
                  {isIdle && (
                    <motion.div
                      className="absolute inset-0 flex flex-col items-end justify-end p-4 pointer-events-none"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <div
                        className="px-3 py-2 rounded-xl text-xs font-mono"
                        style={{
                          background: "rgba(0,0,0,0.65)",
                          border: "1px solid rgba(0,255,170,0.2)",
                          color: "rgba(0,255,170,0.7)",
                          backdropFilter: "blur(8px)",
                        }}
                      >
                        Posisikan wajah → Tekan Scan
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ background: "rgba(7,8,15,0.95)" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {result && <ResultCard result={result} />}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* ── INSTRUKSI ── */}
          <motion.div
            className="bento-instructions bento-card p-6 md:p-7 flex flex-col gap-5"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ boxShadow: "0 0 0 1px rgba(0,255,170,0.2), 0 8px 40px rgba(0,0,0,0.5)" }}
          >
            <div className="flex items-center gap-2">
              <span className="neon-dot" />
              <span className="neon-label text-xs">Instruksi Sableng</span>
            </div>

            <ul className="space-y-3 flex-1">
              {[
                "Maju ke depan kamera.",
                "Tatap lensa, jangan senyum — AI bingung.",
                "Tekan ⚡ MULAI SCANNING di bawah.",
                "Siapkan mental menerima kenyataan pahit.",
              ].map((text, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.08 }}
                >
                  <span className="step-badge">{i + 1}</span>
                  <span className="text-sm leading-relaxed" style={{ color: "#6677aa" }}>
                    {text}
                  </span>
                </motion.li>
              ))}
            </ul>

            <div className="divider" />

            {/* Status indicator */}
            <div className="flex items-center gap-2">
              <motion.span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{
                  background: isScanning ? "#ff3cac" : isResult ? "#00ffaa" : "#2a3555",
                  boxShadow: isScanning
                    ? "0 0 8px #ff3cac"
                    : isResult
                    ? "0 0 8px #00ffaa"
                    : "none",
                }}
                animate={isScanning ? { scale: [1, 1.5, 1] } : {}}
                transition={{ duration: 0.7, repeat: Infinity }}
              />
              <span className="text-xs font-mono" style={{ color: "#2a3555" }}>
                {isScanning ? "MEMINDAI JIWA..." : isResult ? "KHODAM DITEMUKAN" : "SISTEM SIAP"}
              </span>
            </div>
          </motion.div>

          {/* ── KONTROL (tombol + progress) ── */}
          <motion.div
            className="bento-control bento-card p-6 md:p-7 flex flex-col justify-center gap-5"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ boxShadow: "0 0 0 1px rgba(0,255,170,0.2), 0 8px 40px rgba(0,0,0,0.5)" }}
          >
            {/* Progress bar (scanning only) */}
            <AnimatePresence>
              {isScanning && (
                <motion.div
                  className="space-y-2"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    className="flex justify-between text-xs font-mono"
                    style={{ color: "#3d4f70" }}
                  >
                    <span>Menganalisis bio-signal...</span>
                    <span style={{ color: "#00ffaa" }}>{Math.round(progress)}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* CTA Button */}
            {!isResult ? (
              <motion.div
                className="rounded-2xl"
                animate={
                  isIdle
                    ? {
                        boxShadow: [
                          "0 0 0px transparent",
                          "0 0 24px rgba(0,255,170,0.45)",
                          "0 0 0px transparent",
                        ],
                      }
                    : {}
                }
                transition={{ duration: 2.2, repeat: Infinity }}
              >
                <Button
                  id="btn-start-scan"
                  onClick={startScanning}
                  disabled={isScanning}
                  size="lg"
                  className="w-full h-14 rounded-2xl text-base font-black tracking-widest uppercase transition-all duration-200"
                  style={
                    !isScanning
                      ? {
                          background: "linear-gradient(135deg, #00ffaa 0%, #00d4ff 100%)",
                          color: "#060810",
                          border: "none",
                          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2)",
                        }
                      : {}
                  }
                >
                  {isScanning ? (
                    <span className="flex items-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        style={{ display: "inline-block" }}
                      >
                        ◌
                      </motion.span>
                      Memindai Jiwa...
                    </span>
                  ) : (
                    "⚡ Mulai Scanning"
                  )}
                </Button>
              </motion.div>
            ) : (
              <Button
                id="btn-scan-again"
                onClick={reset}
                size="lg"
                variant="outline"
                className="w-full h-14 rounded-2xl text-base font-black tracking-widest uppercase"
              >
                🔄 Scan Lagi
              </Button>
            )}

            <p
              className="text-xs text-center font-mono"
              style={{ color: "#1e2844" }}
            >
              Akurasi spiritual 100% · Ditanggung khodam
            </p>
          </motion.div>

          {/* ── STATS ── */}
          <motion.div
            className="bento-stats bento-card p-6 flex flex-col gap-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ boxShadow: "0 0 0 1px rgba(0,255,170,0.15), 0 8px 40px rgba(0,0,0,0.5)" }}
          >
            <div className="flex items-center gap-2">
              <span className="neon-dot" />
              <span className="neon-label text-xs">Statistik Khodam</span>
            </div>

            {[
              { label: "Tingkat Keganasan", val: 94, color: "#ff3cac" },
              { label: "Indeks Sableng", val: 77, color: "#7928ca" },
              { label: "Power Level", val: 88, color: "#00d4ff" },
              { label: "Mental Rapuh", val: 61, color: "#ff9500" },
            ].map(({ label, val, color }, i) => (
              <div key={label} className="space-y-1.5">
                <div
                  className="flex justify-between text-xs font-mono"
                  style={{ color: "#3d4f70" }}
                >
                  <span>{label}</span>
                  <span style={{ color }}>{val}%</span>
                </div>
                <div
                  className="w-full h-1.5 rounded-full overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.04)" }}
                >
                  <motion.div
                    className="h-full rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${val}%` }}
                    transition={{ duration: 1.2, delay: 0.5 + i * 0.1, ease: "easeOut" }}
                    style={{
                      background: `linear-gradient(90deg, ${color}, ${color}aa)`,
                      boxShadow: `0 0 8px ${color}66`,
                    }}
                  />
                </div>
              </div>
            ))}
          </motion.div>

          {/* ── WARNING ── */}
          <motion.div
            className="bento-warning bento-card p-5 flex items-start gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            style={{ borderColor: "rgba(255,60,172,0.15)", background: "rgba(255,60,172,0.04)" }}
          >
            <motion.span
              className="text-xl flex-shrink-0 mt-0.5"
              animate={{ rotate: [-4, 4, -4] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              ⚠️
            </motion.span>
            <p className="text-xs leading-relaxed" style={{ color: "#4a3355" }}>
              <span className="font-bold" style={{ color: "#ff3cac" }}>
                DISCLAIMER:{" "}
              </span>
              Hasil scan bersifat spiritual dan tidak berdasarkan sains apapun. Jika hasilnya menyakitkan, itu murni salah khodam kamu — bukan kami.
            </p>
          </motion.div>
        </div>
      </div>
    </main>
    </>
  );
}