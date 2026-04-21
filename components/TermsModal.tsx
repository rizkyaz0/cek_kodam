"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TermsModalProps {
  onAgree: () => void;
}

const TERMS = [
  {
    num: "01",
    title: "Kerahasiaan Data Spiritual",
    body: "Dengan menggunakan layanan ini, Anda menyetujui bahwa data aura dan khodam Anda akan diproses oleh server dengan tingkat kepercayaan spiritual tertinggi. Kami tidak bertanggung jawab atas bocornya khodam Anda ke dimensi lain.",
  },
  {
    num: "02",
    title: "Akurasi & Disclaimer",
    body: "Hasil pemindaian bersifat 100% akurat secara kosmik dan tidak dapat digugat di pengadilan manapun, termasuk Mahkamah Agung Dimensi Astral. Jika hasilnya tidak memuaskan, salahkan karma Anda sendiri.",
  },
  {
    num: "03",
    title: "Risiko Psikologis",
    body: "Pengguna wajib menyiapkan mental sebelum melakukan pemindaian. Kami tidak bertanggung jawab atas syok, malu di depan teman sekelas, atau trauma berkepanjangan akibat hasil gacha yang tidak diinginkan.",
  },
  {
    num: "04",
    title: "Penggunaan Audio",
    body: "Aplikasi ini akan memutar efek suara dan musik latar. Dengan melanjutkan, Anda menyetujui bahwa telinga Anda siap menerima konsekuensi audio yang mungkin terjadi, termasuk suara-suara yang tidak dapat dijelaskan secara ilmiah.",
  },
  {
    num: "05",
    title: "Hak Kekayaan Intelektual Khodam",
    body: "Seluruh khodam yang terdaftar dalam database kami adalah entitas berlisensi. Dilarang mereproduksi, mendistribusikan, atau memprovokasi khodam yang Anda dapatkan tanpa izin tertulis dari pihak yang berwenang di alam gaib.",
  },
];

export function TermsModal({ onAgree }: TermsModalProps) {
  const [checked, setChecked] = useState(false);
  const [appearing, setAppearing] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  const handleAgree = () => {
    if (!checked) return;
    setAppearing(true);
    setTimeout(() => onAgree(), 300);
  };

  return (
    <AnimatePresence>
      {!appearing && (
        <motion.div
          className="fixed inset-0 z-[9000] flex items-center justify-center p-4"
          style={{ background: "rgba(4, 5, 10, 0.97)", backdropFilter: "blur(16px)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {/* Ambient glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,255,170,0.04) 0%, transparent 70%)",
            }}
          />

          <motion.div
            className="relative w-full max-w-lg flex flex-col rounded-2xl overflow-hidden"
            style={{
              background: "rgba(10, 12, 22, 0.98)",
              border: "1px solid rgba(0,255,170,0.2)",
              boxShadow:
                "0 0 0 1px rgba(0,255,170,0.08), 0 30px 80px rgba(0,0,0,0.8), 0 0 100px rgba(0,255,170,0.05)",
              maxHeight: "90vh",
            }}
            initial={{ scale: 0.9, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            transition={{ type: "spring", damping: 20, stiffness: 260, delay: 0.1 }}
          >
            {/* ── Header ── */}
            <div
              className="flex-shrink-0 px-6 pt-6 pb-4"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            >
              {/* Official seal row */}
              <div className="flex items-center gap-3 mb-3">
                <motion.div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-lg"
                  style={{
                    background: "rgba(0,255,170,0.1)",
                    border: "2px solid rgba(0,255,170,0.4)",
                    boxShadow: "0 0 16px rgba(0,255,170,0.2)",
                  }}
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  ⚖️
                </motion.div>
                <div>
                  <p
                    className="text-xs font-mono font-bold tracking-[0.2em] uppercase"
                    style={{ color: "#00ffaa", textShadow: "0 0 8px #00ffaa" }}
                  >
                    Dokumen Resmi · Ref: SKP-2026-X
                  </p>
                  <h2
                    className="text-lg font-black uppercase leading-tight"
                    style={{ color: "#ffffff" }}
                  >
                    Syarat &amp; Ketentuan Penggunaan
                  </h2>
                </div>
              </div>

              {/* Warning badge */}
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-lg"
                style={{
                  background: "rgba(255, 60, 172, 0.08)",
                  border: "1px solid rgba(255, 60, 172, 0.25)",
                }}
              >
                <motion.span
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  🔴
                </motion.span>
                <p className="text-xs font-mono" style={{ color: "#ff3cac" }}>
                  HARAP BACA DENGAN SEKSAMA SEBELUM MELANJUTKAN
                </p>
              </div>
            </div>

            {/* ── Scrollable body ── */}
            <div
              ref={bodyRef}
              className="flex-1 overflow-y-auto px-6 py-5 space-y-5"
              style={{ minHeight: 0 }}
            >
              {TERMS.map((term, i) => (
                <motion.div
                  key={term.num}
                  className="flex gap-3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.07 }}
                >
                  <span
                    className="flex-shrink-0 font-mono font-black text-xs mt-0.5 w-8 text-right"
                    style={{ color: "rgba(0,255,170,0.5)" }}
                  >
                    {term.num}
                  </span>
                  <div className="space-y-1">
                    <p
                      className="text-sm font-bold"
                      style={{ color: "#ccd8ee" }}
                    >
                      {term.title}
                    </p>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: "#445577" }}
                    >
                      {term.body}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Signature line */}
              <div
                className="mt-6 pt-4 text-center"
                style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
              >
                <p className="text-xs font-mono" style={{ color: "#2a3555" }}>
                  Dikeluarkan oleh · BADAN PENGAWAS KHODAM NASIONAL
                </p>
                <p className="text-xs font-mono" style={{ color: "#1a2235" }}>
                  Dokumen ini sah secara aura dan tidak dapat dibatalkan
                </p>
              </div>
            </div>

            {/* ── Footer: checkbox + button ── */}
            <div
              className="flex-shrink-0 px-6 py-5 space-y-4"
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              {/* Checkbox agreement */}
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative flex-shrink-0 mt-0.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => setChecked(e.target.checked)}
                    className="sr-only"
                  />
                  <div
                    className="w-5 h-5 rounded flex items-center justify-center transition-all duration-200"
                    style={{
                      background: checked ? "rgba(0,255,170,0.2)" : "transparent",
                      border: `2px solid ${checked ? "#00ffaa" : "rgba(255,255,255,0.15)"}`,
                      boxShadow: checked ? "0 0 10px rgba(0,255,170,0.4)" : "none",
                    }}
                  >
                    {checked && (
                      <motion.span
                        className="text-xs"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        style={{ color: "#00ffaa" }}
                      >
                        ✓
                      </motion.span>
                    )}
                  </div>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: "#445577" }}>
                  Saya telah membaca, memahami, dan menyetujui seluruh syarat &amp; ketentuan di atas.
                  Saya siap menerima kenyataan apapun yang khodam saya miliki.
                </p>
              </label>

              {/* CTA Button */}
              <motion.button
                onClick={handleAgree}
                disabled={!checked}
                className="w-full h-12 rounded-xl font-black text-sm uppercase tracking-widest transition-all duration-200 disabled:cursor-not-allowed"
                style={
                  checked
                    ? {
                        background: "linear-gradient(135deg, #00ffaa 0%, #00d4ff 100%)",
                        color: "#060810",
                        border: "none",
                        boxShadow: "0 0 20px rgba(0,255,170,0.3)",
                      }
                    : {
                        background: "rgba(255,255,255,0.04)",
                        color: "#2a3555",
                        border: "1px solid rgba(255,255,255,0.07)",
                      }
                }
                animate={
                  checked
                    ? {
                        boxShadow: [
                          "0 0 0px transparent",
                          "0 0 24px rgba(0,255,170,0.45)",
                          "0 0 0px transparent",
                        ],
                      }
                    : {}
                }
                transition={{ duration: 2, repeat: Infinity }}
                whileTap={checked ? { scale: 0.97 } : {}}
              >
                {checked ? "⚡ Saya Setuju — Lanjutkan" : "Centang Persetujuan Dulu"}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
