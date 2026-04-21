"use client";

/**
 * WebcamScanner — selalu render webcam di state idle & scanning.
 * Overlay laser hanya muncul saat isScanning === true.
 */

import Webcam from "react-webcam";
import { motion, AnimatePresence } from "framer-motion";

interface WebcamScannerProps {
  webcamRef: React.RefObject<Webcam | null>;
  isScanning: boolean;
}

export function WebcamScanner({ webcamRef, isScanning }: WebcamScannerProps) {
  return (
    <div className="relative w-full h-full bg-black overflow-hidden">
      {/* ── Live feed — selalu on ── */}
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        mirrored
        videoConstraints={{ facingMode: "user", aspectRatio: 16 / 9 }}
        className="w-full h-full object-cover"
      />

      {/* ── Scanline TV noise — selalu ada saat kamera nyala ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.10) 2px, rgba(0,0,0,0.10) 4px)",
          opacity: 0.7,
          mixBlendMode: "overlay",
        }}
      />

      {/* ── HUD Corner Brackets — selalu ada ── */}
      <div className="absolute inset-3 pointer-events-none">
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#00ffaa] rounded-sm opacity-70" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#00ffaa] rounded-sm opacity-70" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#00ffaa] rounded-sm opacity-70" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#00ffaa] rounded-sm opacity-70" />
      </div>

      {/* ── Scanning Laser — hanya saat isScanning ── */}
      <AnimatePresence>
        {isScanning && (
          <>
            {/* Primary laser beam */}
            <motion.div
              className="absolute left-0 right-0 pointer-events-none"
              style={{
                height: "3px",
                background:
                  "linear-gradient(90deg, transparent 0%, #00ffaa 25%, #7fff00 50%, #00ffaa 75%, transparent 100%)",
                boxShadow: "0 0 18px 6px rgba(0,255,170,0.6)",
              }}
              initial={{ top: "0%" }}
              animate={{ top: ["5%", "95%", "5%"] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
            />
            {/* Secondary fainter beam */}
            <motion.div
              className="absolute left-0 right-0 pointer-events-none opacity-40"
              style={{
                height: "1px",
                background:
                  "linear-gradient(90deg, transparent, #00eaff 30%, #00eaff 70%, transparent)",
                boxShadow: "0 0 8px 2px rgba(0,234,255,0.5)",
              }}
              initial={{ top: "100%" }}
              animate={{ top: ["95%", "5%", "95%"] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
            />
          </>
        )}
      </AnimatePresence>

      {/* ── Status Badge ── */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 pointer-events-none">
        <motion.div
          className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest"
          style={{
            color: isScanning ? "#ff3cac" : "#00ffaa",
            border: `1px solid ${isScanning ? "rgba(255,60,172,0.5)" : "rgba(0,255,170,0.4)"}`,
            background: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(8px)",
            textShadow: `0 0 8px ${isScanning ? "#ff3cac" : "#00ffaa"}`,
          }}
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: isScanning ? 0.6 : 2, repeat: Infinity }}
        >
          <span
            className="inline-block w-1.5 h-1.5 rounded-full"
            style={{
              background: isScanning ? "#ff3cac" : "#00ffaa",
              boxShadow: `0 0 6px ${isScanning ? "#ff3cac" : "#00ffaa"}`,
            }}
          />
          {isScanning ? "SCANNING..." : "LIVE"}
        </motion.div>
      </div>
    </div>
  );
}
