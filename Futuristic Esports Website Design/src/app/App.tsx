import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Shield, Radio, Calendar, Trophy, Users, BarChart3,
  Play, Wifi, Activity, Clock, Award, Menu, X,
  Zap, TrendingUp, ChevronUp, ChevronDown, Target, Eye
} from "lucide-react";

// ─── DATA ────────────────────────────────────────────────────────────────────

interface Team {
  id: number; name: string; tag: string; rank: number;
  wins: number; losses: number; points: number;
  winrate: number; group: "A" | "B" | "C" | "D"; accent: string;
}

const TEAMS: Team[] = [
  { id: 1, name: "RRQ HOSHI", tag: "RRQ", rank: 1, wins: 21, losses: 2, points: 2180, winrate: 91.3, group: "A", accent: "#FF3366" },
  { id: 2, name: "EVOS ESPORTS", tag: "EVS", rank: 2, wins: 19, losses: 4, points: 1940, winrate: 82.6, group: "A", accent: "#FF6B00" },
  { id: 3, name: "PHANTOM RX", tag: "PHX", rank: 3, wins: 17, losses: 6, points: 1720, winrate: 73.9, group: "A", accent: "#7C3AED" },
  { id: 4, name: "GHOST PROTOCOL", tag: "GHP", rank: 9, wins: 12, losses: 11, points: 1240, winrate: 52.2, group: "A", accent: "#4B5563" },
  { id: 5, name: "FROST BYTE", tag: "FRB", rank: 16, wins: 8, losses: 15, points: 870, winrate: 34.8, group: "A", accent: "#60A5FA" },
  { id: 6, name: "NEON STRIKE", tag: "NST", rank: 22, wins: 5, losses: 18, points: 540, winrate: 21.7, group: "A", accent: "#F59E0B" },
  { id: 7, name: "ABYSS CORP", tag: "ABY", rank: 27, wins: 2, losses: 21, points: 230, winrate: 8.7, group: "A", accent: "#374151" },
  { id: 8, name: "BIGETRON RED", tag: "BTR", rank: 4, wins: 18, losses: 5, points: 1850, winrate: 78.3, group: "B", accent: "#EF4444" },
  { id: 9, name: "TEAM FLASH", tag: "TFL", rank: 5, wins: 17, losses: 6, points: 1760, winrate: 73.9, group: "B", accent: "#F59E0B" },
  { id: 10, name: "NOVA ESPORTS", tag: "NVE", rank: 7, wins: 14, losses: 9, points: 1450, winrate: 60.9, group: "B", accent: "#3B82F6" },
  { id: 11, name: "DELTA OPS", tag: "DLT", rank: 11, wins: 11, losses: 12, points: 1130, winrate: 47.8, group: "B", accent: "#10B981" },
  { id: 12, name: "SHADOW OPS", tag: "SHO", rank: 17, wins: 8, losses: 15, points: 820, winrate: 34.8, group: "B", accent: "#6B7280" },
  { id: 13, name: "BLAZE UNIT", tag: "BLZ", rank: 23, wins: 4, losses: 19, points: 450, winrate: 17.4, group: "B", accent: "#F97316" },
  { id: 14, name: "CRYSTAL EDG", tag: "CRE", rank: 28, wins: 1, losses: 22, points: 120, winrate: 4.3, group: "B", accent: "#A78BFA" },
  { id: 15, name: "NATUS VINCERE", tag: "NaVi", rank: 6, wins: 16, losses: 7, points: 1640, winrate: 69.6, group: "C", accent: "#FBBF24" },
  { id: 16, name: "SENTINEL X", tag: "SNT", rank: 8, wins: 14, losses: 9, points: 1430, winrate: 60.9, group: "C", accent: "#00D9FF" },
  { id: 17, name: "DARK MATTER", tag: "DKM", rank: 10, wins: 12, losses: 11, points: 1230, winrate: 52.2, group: "C", accent: "#8B5CF6" },
  { id: 18, name: "WARZONE X", tag: "WZX", rank: 13, wins: 10, losses: 13, points: 1020, winrate: 43.5, group: "C", accent: "#059669" },
  { id: 19, name: "QUANTUM X", tag: "QTX", rank: 19, wins: 7, losses: 16, points: 720, winrate: 30.4, group: "C", accent: "#7C3AED" },
  { id: 20, name: "VOID WALKER", tag: "VDW", rank: 24, wins: 3, losses: 20, points: 340, winrate: 13.0, group: "C", accent: "#374151" },
  { id: 21, name: "ECLIPSE GG", tag: "ECP", rank: 26, wins: 2, losses: 21, points: 240, winrate: 8.7, group: "C", accent: "#DC2626" },
  { id: 22, name: "OGS ESPORTS", tag: "OGS", rank: 12, wins: 11, losses: 12, points: 1120, winrate: 47.8, group: "D", accent: "#0EA5E9" },
  { id: 23, name: "VIPER SQUAD", tag: "VPS", rank: 14, wins: 10, losses: 13, points: 1010, winrate: 43.5, group: "D", accent: "#16A34A" },
  { id: 24, name: "STEEL WOLF", tag: "STW", rank: 15, wins: 9, losses: 14, points: 930, winrate: 39.1, group: "D", accent: "#9CA3AF" },
  { id: 25, name: "BINARY STORM", tag: "BST", rank: 18, wins: 8, losses: 15, points: 800, winrate: 34.8, group: "D", accent: "#06B6D4" },
  { id: 26, name: "TITAN FC", tag: "TTN", rank: 20, wins: 6, losses: 17, points: 640, winrate: 26.1, group: "D", accent: "#DC2626" },
  { id: 27, name: "NEXUS TEAM", tag: "NXT", rank: 21, wins: 5, losses: 18, points: 530, winrate: 21.7, group: "D", accent: "#10B981" },
  { id: 28, name: "RED DRAGON", tag: "RDG", rank: 25, wins: 3, losses: 20, points: 310, winrate: 13.0, group: "D", accent: "#EF4444" },
];

interface BracketMatch {
  id: string; team1: string; tag1: string; team2: string; tag2: string;
  score1: number | null; score2: number | null; winner: string | null;
  status: "complete" | "live" | "pending"; map?: string; format: string;
}

const QF_MATCHES: BracketMatch[] = [
  { id: "QF1", team1: "RRQ HOSHI", tag1: "RRQ", team2: "STEEL WOLF", tag2: "STW", score1: 2, score2: 0, winner: "RRQ HOSHI", status: "complete", map: "ASCENSION", format: "BO3" },
  { id: "QF2", team1: "EVOS ESPORTS", tag1: "EVS", team2: "VIPER SQUAD", tag2: "VPS", score1: 2, score2: 1, winner: "EVOS ESPORTS", status: "complete", map: "HIGHRISE", format: "BO3" },
  { id: "QF3", team1: "BIGETRON RED", tag1: "BTR", team2: "SENTINEL X", tag2: "SNT", score1: 1, score2: 1, winner: null, status: "live", map: "NUKETOWN", format: "BO3" },
  { id: "QF4", team1: "TEAM FLASH", tag1: "TFL", team2: "NATUS VINCERE", tag2: "NaVi", score1: null, score2: null, winner: null, status: "pending", format: "BO3" },
];

const SF_MATCHES: BracketMatch[] = [
  { id: "SF1", team1: "RRQ HOSHI", tag1: "RRQ", team2: "EVOS ESPORTS", tag2: "EVS", score1: null, score2: null, winner: null, status: "pending", format: "BO5" },
  { id: "SF2", team1: "TBD", tag1: "???", team2: "TBD", tag2: "???", score1: null, score2: null, winner: null, status: "pending", format: "BO5" },
];

const FINAL_MATCH: BracketMatch = {
  id: "F1", team1: "TBD", tag1: "???", team2: "TBD", tag2: "???",
  score1: null, score2: null, winner: null, status: "pending", format: "BO7"
};

interface ScheduleMatch {
  id: string; time: string; date: string; team1: string; team2: string;
  status: "upcoming" | "live" | "completed"; maps: string[];
  format: string; round: string; score?: string;
}

const SCHEDULE: ScheduleMatch[] = [
  { id: "s1", time: "14:00", date: "15 JUN", team1: "RRQ HOSHI", team2: "STEEL WOLF", status: "completed", maps: ["ASCENSION", "HIGHRISE"], format: "BO3", round: "QUARTER FINALS", score: "2-0" },
  { id: "s2", time: "16:00", date: "15 JUN", team1: "EVOS ESPORTS", team2: "VIPER SQUAD", status: "completed", maps: ["RUST", "TERMINAL", "CRASH"], format: "BO3", round: "QUARTER FINALS", score: "2-1" },
  { id: "s3", time: "18:00", date: "15 JUN", team1: "BIGETRON RED", team2: "SENTINEL X", status: "live", maps: ["NUKETOWN", "STANDOFF", "RUST"], format: "BO3", round: "QUARTER FINALS" },
  { id: "s4", time: "20:00", date: "15 JUN", team1: "TEAM FLASH", team2: "NATUS VINCERE", status: "upcoming", maps: ["CRASH", "TERMINAL", "HIGHRISE"], format: "BO3", round: "QUARTER FINALS" },
  { id: "s5", time: "14:00", date: "16 JUN", team1: "RRQ HOSHI", team2: "TBD", status: "upcoming", maps: ["TBD"], format: "BO5", round: "SEMI FINALS" },
  { id: "s6", time: "18:00", date: "16 JUN", team1: "TBD", team2: "TBD", status: "upcoming", maps: ["TBD"], format: "BO5", round: "SEMI FINALS" },
  { id: "s7", time: "16:00", date: "17 JUN", team1: "TBD", team2: "TBD", status: "upcoming", maps: ["TBD"], format: "BO7", round: "GRAND FINAL" },
];

// ─── BRACKET LAYOUT CONSTANTS ─────────────────────────────────────────────────
const CW = 172; // card width px
const CH = 72;  // card height px
const CONN = 44; // connector width px
const IG = 12;  // inner gap px
const OG = 52;  // outer gap px

// QF y positions: [y_top, y_center]
const QF_POS = [
  { top: 0, center: CH / 2 },
  { top: CH + IG, center: CH + IG + CH / 2 },
  { top: CH + IG + CH + OG, center: CH + IG + CH + OG + CH / 2 },
  { top: CH + IG + CH + OG + CH + IG, center: CH + IG + CH + OG + CH + IG + CH / 2 },
];
// = [0,36], [84,120], [208,244], [292,328]

const SF_CENTER_Y = [
  (QF_POS[0].center + QF_POS[1].center) / 2, // (36+120)/2 = 78
  (QF_POS[2].center + QF_POS[3].center) / 2, // (244+328)/2 = 286
];
const SF_POS = SF_CENTER_Y.map(c => ({ top: c - CH / 2, center: c }));

const FIN_CENTER_Y = (SF_CENTER_Y[0] + SF_CENTER_Y[1]) / 2; // (78+286)/2 = 182
const FIN_POS = { top: FIN_CENTER_Y - CH / 2, center: FIN_CENTER_Y };

const SVG_H = QF_POS[3].top + CH + 8; // 292+72+8 = 372
const SVG_TOTAL_W = 4 * CW + 3 * CONN + 120;

const QF_X = 0;
const SF_X = CW + CONN;      // 216
const FIN_X = 2 * (CW + CONN); // 432
const CHAMP_X = FIN_X + CW + CONN + 8; // 656

const MID1 = CW + CONN / 2; // QF→SF midpoint x
const MID2 = SF_X + CW + CONN / 2; // SF→Final midpoint x

// ─── SVG CROWN LOGO ───────────────────────────────────────────────────────────

function AnvaLogo({ size = 1, glow = true }: { size?: number; glow?: boolean }) {
  const s = size;
  return (
    <svg
      width={200 * s} height={130 * s}
      viewBox="0 0 200 130"
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: glow ? "drop-shadow(0 0 12px rgba(0,217,255,0.7)) drop-shadow(0 0 30px rgba(0,217,255,0.3))" : undefined }}
    >
      <defs>
        <linearGradient id={`silver-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5f5f5" />
          <stop offset="20%" stopColor="#c8c8c8" />
          <stop offset="40%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#b0b0b0" />
          <stop offset="80%" stopColor="#e0e0e0" />
          <stop offset="100%" stopColor="#d0d0d0" />
        </linearGradient>
        <linearGradient id={`silver2-${size}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#c0c0c0" />
          <stop offset="100%" stopColor="#909090" />
        </linearGradient>
        <linearGradient id={`gem-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00D9FF" />
          <stop offset="50%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#00D9FF" />
        </linearGradient>
      </defs>

      {/* Crown body */}
      <path
        d="M 12 78 L 12 60 L 32 16 L 52 44 L 78 22 L 100 6 L 122 22 L 148 44 L 168 16 L 188 60 L 188 78 L 188 86 L 12 86 Z"
        fill={`url(#silver-${size})`}
        stroke="rgba(0,217,255,0.4)"
        strokeWidth="0.8"
      />

      {/* Crown base band */}
      <rect x="12" y="76" width="176" height="10" rx="1" fill={`url(#silver2-${size})`} />

      {/* Decorative band lines */}
      <line x1="12" y1="79" x2="188" y2="79" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
      <line x1="12" y1="83" x2="188" y2="83" stroke="rgba(0,0,0,0.2)" strokeWidth="0.5" />

      {/* Crown gems */}
      <circle cx="100" cy="9" r="5" fill={`url(#gem-${size})`} />
      <circle cx="100" cy="9" r="3" fill="rgba(0,217,255,0.8)" />

      <polygon points="32,18 36,10 40,18 36,14" fill={`url(#gem-${size})`} opacity="0.8" />
      <polygon points="160,18 164,10 168,18 164,14" fill={`url(#gem-${size})`} opacity="0.8" />

      {/* Inner highlight on crown */}
      <path
        d="M 20 72 L 20 62 L 36 26 L 52 50 L 78 28 L 100 14 L 122 28 L 148 50 L 164 26 L 180 62 L 180 72"
        fill="none"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="0.5"
      />

      {/* ANVA text */}
      <text
        x="100" y="112"
        textAnchor="middle"
        fontFamily="Orbitron, monospace"
        fontSize="26"
        fontWeight="900"
        fill={`url(#silver-${size})`}
        letterSpacing="10"
      >
        ANVA
      </text>

      {/* E-SPORT text */}
      <text
        x="100" y="126"
        textAnchor="middle"
        fontFamily="Rajdhani, sans-serif"
        fontSize="9"
        fontWeight="600"
        fill="#00D9FF"
        letterSpacing="6"
        opacity="0.9"
      >
        E-SPORT
      </text>
    </svg>
  );
}

function AnvaLogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.65} viewBox="0 0 200 130" xmlns="http://www.w3.org/2000/svg"
      style={{ filter: "drop-shadow(0 0 6px rgba(0,217,255,0.6))" }}>
      <defs>
        <linearGradient id="silver-mark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5f5f5" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#c0c0c0" />
        </linearGradient>
        <linearGradient id="gem-mark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00D9FF" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <path d="M 12 78 L 12 60 L 32 16 L 52 44 L 78 22 L 100 6 L 122 22 L 148 44 L 168 16 L 188 60 L 188 78 L 188 86 L 12 86 Z"
        fill="url(#silver-mark)" stroke="rgba(0,217,255,0.5)" strokeWidth="1" />
      <rect x="12" y="76" width="176" height="10" rx="1" fill="url(#silver-mark)" />
      <circle cx="100" cy="9" r="5" fill="url(#gem-mark)" />
      <text x="100" y="112" textAnchor="middle" fontFamily="Orbitron, monospace" fontSize="26"
        fontWeight="900" fill="url(#silver-mark)" letterSpacing="10">ANVA</text>
      <text x="100" y="126" textAnchor="middle" fontFamily="Rajdhani, sans-serif" fontSize="9"
        fontWeight="600" fill="#00D9FF" letterSpacing="6">E-SPORT</text>
    </svg>
  );
}

// ─── UI HELPERS ───────────────────────────────────────────────────────────────

function HudCorners({ color = "#00D9FF", size = 10, width = 1.5 }: { color?: string; size?: number; width?: number }) {
  const s = { position: "absolute" as const, width: size, height: size };
  const b = `${width}px solid ${color}`;
  return (
    <>
      <span style={{ ...s, top: 0, left: 0, borderTop: b, borderLeft: b }} />
      <span style={{ ...s, top: 0, right: 0, borderTop: b, borderRight: b }} />
      <span style={{ ...s, bottom: 0, left: 0, borderBottom: b, borderLeft: b }} />
      <span style={{ ...s, bottom: 0, right: 0, borderBottom: b, borderRight: b }} />
    </>
  );
}

function SectionLabel({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 mb-2">
      <span className="text-[10px] font-orbitron tracking-[0.3em] text-[#00D9FF] opacity-70">◈</span>
      <span className="text-[10px] font-orbitron tracking-[0.3em] text-[#00D9FF] uppercase opacity-70">{label}</span>
      <span className="flex-1 h-px bg-gradient-to-r from-[#00D9FF]/30 to-transparent" />
    </div>
  );
}

function GlowButton({
  children, variant = "primary", onClick, className = ""
}: {
  children: React.ReactNode; variant?: "primary" | "secondary" | "ghost";
  onClick?: () => void; className?: string;
}) {
  const base = "relative font-orbitron text-xs tracking-widest px-5 py-2.5 transition-all duration-200 cursor-pointer select-none overflow-hidden";
  const variants = {
    primary: "bg-[#00D9FF] text-[#05070D] font-bold hover:shadow-[0_0_20px_rgba(0,217,255,0.6)] hover:brightness-110",
    secondary: "border border-[#00D9FF]/50 text-[#00D9FF] hover:bg-[#00D9FF]/10 hover:border-[#00D9FF] hover:shadow-[0_0_15px_rgba(0,217,255,0.3)]",
    ghost: "border border-[#7C3AED]/50 text-[#a78bfa] hover:bg-[#7C3AED]/10 hover:border-[#7C3AED] hover:shadow-[0_0_15px_rgba(124,58,237,0.3)]",
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
}

function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-red-500/20 border border-red-500/40 text-red-400 text-[10px] font-orbitron tracking-widest">
      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
      LIVE
    </span>
  );
}

function StatusBadge({ status }: { status: "upcoming" | "live" | "completed" | "complete" | "pending" }) {
  if (status === "live") return <LiveBadge />;
  if (status === "completed" || status === "complete") return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-500/10 border border-green-500/30 text-green-400 text-[10px] font-orbitron tracking-widest">DONE</span>
  );
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#00D9FF]/5 border border-[#00D9FF]/20 text-[#00D9FF]/60 text-[10px] font-orbitron tracking-widest">UPCOMING</span>
  );
}

// ─── LOADING SCREEN ───────────────────────────────────────────────────────────

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);
  const phases = ["ESTABLISHING CONNECTION", "LOADING COMBAT DATA", "SYNCING TOURNAMENT", "DEPLOYING INTERFACE"];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        const next = p + (Math.random() * 5 + 2);
        if (next >= 100) { clearInterval(interval); setTimeout(onComplete, 600); return 100; }
        return next;
      });
    }, 80);
    const phaseInterval = setInterval(() => setPhase(p => Math.min(p + 1, 3)), 750);
    return () => { clearInterval(interval); clearInterval(phaseInterval); };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#05070D]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Radar rings */}
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="absolute rounded-full border border-[#00D9FF]/10 animate-ping"
          style={{ width: i * 180, height: i * 180, animationDelay: `${i * 0.3}s`, animationDuration: "3s" }} />
      ))}

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: "linear-gradient(rgba(0,217,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,0.5) 1px, transparent 1px)",
        backgroundSize: "40px 40px"
      }} />

      {/* Rotating radar */}
      <div className="absolute" style={{ width: 320, height: 320, animation: "spin 4s linear infinite" }}>
        <svg width="320" height="320" viewBox="0 0 320 320">
          <defs>
            <radialGradient id="radarGrad">
              <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#00D9FF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d="M 160 160 L 160 10 A 150 150 0 0 1 277 235 Z" fill="url(#radarGrad)" />
          <circle cx="160" cy="160" r="150" fill="none" stroke="rgba(0,217,255,0.2)" strokeWidth="1" />
          <circle cx="160" cy="160" r="100" fill="none" stroke="rgba(0,217,255,0.1)" strokeWidth="1" />
          <circle cx="160" cy="160" r="50" fill="none" stroke="rgba(0,217,255,0.1)" strokeWidth="1" />
          <line x1="10" y1="160" x2="310" y2="160" stroke="rgba(0,217,255,0.1)" strokeWidth="0.5" />
          <line x1="160" y1="10" x2="160" y2="310" stroke="rgba(0,217,255,0.1)" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Logo */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 mb-12"
      >
        <AnvaLogo size={1.1} glow />
      </motion.div>

      {/* Status text */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        className="relative z-10 text-center mb-8">
        <p className="font-orbitron text-[10px] tracking-[0.4em] text-[#00D9FF]/60 mb-1">{phases[phase]}</p>
        <p className="font-rajdhani text-xs text-white/20 tracking-widest">DELTA FORCE MOBILE CHAMPIONSHIP</p>
      </motion.div>

      {/* Progress bar */}
      <div className="relative z-10 w-64">
        <div className="flex justify-between mb-1.5">
          <span className="font-orbitron text-[9px] text-[#00D9FF]/40 tracking-widest">LOADING</span>
          <span className="font-orbitron text-[9px] text-[#00D9FF] tracking-widest">{Math.round(progress)}%</span>
        </div>
        <div className="h-[2px] bg-white/5 w-full relative overflow-hidden">
          <motion.div className="h-full bg-[#00D9FF]" style={{ width: `${progress}%` }}
            transition={{ ease: "linear" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            style={{ animation: "shimmer 1.5s infinite" }} />
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
      `}</style>
    </motion.div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { id: "hero", label: "HOME" },
  { id: "live", label: "LIVE" },
  { id: "bracket", label: "BRACKET" },
  { id: "schedule", label: "SCHEDULE" },
  { id: "teams", label: "TEAMS" },
  { id: "standings", label: "STANDINGS" },
];

function Navbar({ active }: { active: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? "bg-[#05070D]/95 border-b border-[#00D9FF]/10 backdrop-blur-sm" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollTo("hero")} className="flex-shrink-0">
            <AnvaLogoMark size={44} />
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <button key={link.id} onClick={() => scrollTo(link.id)}
                className={`px-4 py-2 font-orbitron text-[10px] tracking-widest transition-all duration-200 relative ${
                  active === link.id
                    ? "text-[#00D9FF]"
                    : "text-white/40 hover:text-white/80"
                }`}
              >
                {link.label}
                {active === link.id && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-[#00D9FF]" />
                )}
              </button>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            <button className="hidden md:flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 text-red-400 font-orbitron text-[10px] tracking-widest hover:bg-red-500/20 transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              WATCH LIVE
            </button>
            <button className="md:hidden text-white/60" onClick={() => setMobileOpen(v => !v)}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-16 left-0 right-0 z-40 bg-[#05070D]/98 border-b border-[#00D9FF]/10 backdrop-blur-sm px-4 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map(link => (
              <button key={link.id} onClick={() => scrollTo(link.id)}
                className={`w-full text-left px-4 py-3 font-orbitron text-[10px] tracking-widest transition-colors ${
                  active === link.id ? "text-[#00D9FF] bg-[#00D9FF]/5" : "text-white/50 hover:text-white/80"
                }`}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── HERO SECTION ─────────────────────────────────────────────────────────────

function HeroSection() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(0,217,255,0.04) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 70%, rgba(124,58,237,0.06) 0%, transparent 60%), #05070D"
        }} />

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: "linear-gradient(rgba(0,217,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,1) 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />

      {/* Diagonal accent lines */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="absolute h-px bg-gradient-to-r from-transparent via-[#00D9FF]/50 to-transparent"
            style={{ top: `${15 + i * 18}%`, left: "-20%", right: "-20%", transform: `rotate(-${8 + i * 2}deg)` }} />
        ))}
      </div>

      {/* Radar in corner */}
      <div className="absolute bottom-12 right-8 opacity-20 hidden lg:block" style={{ animation: "spin 8s linear infinite" }}>
        <svg width="160" height="160" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="75" fill="none" stroke="#00D9FF" strokeWidth="0.8" />
          <circle cx="80" cy="80" r="50" fill="none" stroke="#00D9FF" strokeWidth="0.5" />
          <circle cx="80" cy="80" r="25" fill="none" stroke="#00D9FF" strokeWidth="0.5" />
          <line x1="5" y1="80" x2="155" y2="80" stroke="#00D9FF" strokeWidth="0.5" />
          <line x1="80" y1="5" x2="80" y2="155" stroke="#00D9FF" strokeWidth="0.5" />
          <path d="M 80 80 L 80 5 A 75 75 0 0 1 142 117 Z" fill="rgba(0,217,255,0.15)" />
        </svg>
      </div>

      {/* HUD corner marks */}
      <div className="absolute top-20 left-6 opacity-30">
        <div className="w-8 h-8 border-t border-l border-[#00D9FF]" />
        <span className="font-orbitron text-[8px] text-[#00D9FF] tracking-widest mt-1 block">SYS.ONLINE</span>
      </div>
      <div className="absolute top-20 right-6 opacity-30 text-right">
        <div className="w-8 h-8 border-t border-r border-[#00D9FF] ml-auto" />
        <span className="font-orbitron text-[8px] text-[#00D9FF] tracking-widest mt-1 block">FEED.LIVE</span>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto">
        {/* Status line */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="flex items-center gap-3 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span className="font-orbitron text-[9px] tracking-[0.4em] text-white/40">TOURNAMENT IN PROGRESS</span>
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
        </motion.div>

        {/* Logo */}
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }} className="mb-8">
          <AnvaLogo size={1.3} glow />
        </motion.div>

        {/* Title */}
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="font-orbitron text-3xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-3 tracking-tight"
          style={{ textShadow: "0 0 40px rgba(0,217,255,0.2)" }}>
          ANVA E-SPORT
          <br />
          <span className="text-[#00D9FF]" style={{ textShadow: "0 0 30px rgba(0,217,255,0.6)" }}>TOURNAMENT</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="font-rajdhani text-base md:text-xl text-[#7C3AED] font-semibold tracking-[0.2em] mb-4 uppercase">
          Delta Force Mobile Championship
        </motion.p>

        {/* Description */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-10">
          {["28 ELITE TEAMS", "LIVE TOURNAMENT", "COMMUNITY EVENT"].map((item, i) => (
            <span key={i} className="font-orbitron text-[10px] tracking-widest text-white/50 flex items-center gap-2">
              {i > 0 && <span className="text-[#00D9FF]/30">◈</span>}
              {item}
            </span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-3">
          <GlowButton variant="primary" onClick={() => scrollTo("bracket")}>
            ◈ VIEW BRACKET
          </GlowButton>
          <GlowButton variant="ghost">
            <span className="flex items-center gap-2"><Play size={10} /> WATCH STREAM</span>
          </GlowButton>
          <GlowButton variant="secondary" onClick={() => scrollTo("schedule")}>
            MATCH SCHEDULE
          </GlowButton>
        </motion.div>
      </div>

      {/* Bottom scroll hint */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-orbitron text-[8px] tracking-[0.4em] text-white/20">SCROLL</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#00D9FF]/30 to-transparent" />
      </motion.div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}

// ─── LIVE MATCH SECTION ───────────────────────────────────────────────────────

function LiveMatchSection() {
  const [elapsed, setElapsed] = useState({ m: 18, s: 34 });
  useEffect(() => {
    const t = setInterval(() => setElapsed(e => {
      const s = e.s + 1;
      return s >= 60 ? { m: e.m + 1, s: 0 } : { m: e.m, s };
    }), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="live" className="py-20 px-4 md:px-8 bg-[#0B0F19]">
      <div className="max-w-7xl mx-auto">
        <SectionLabel label="LIVE NOW" />
        <h2 className="font-orbitron text-2xl md:text-3xl font-bold text-white mb-8">
          MATCH <span className="text-[#00D9FF]">CENTER</span>
        </h2>

        {/* Live match card */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="relative border border-[#00D9FF]/30 bg-[#05070D] overflow-hidden"
          style={{ boxShadow: "0 0 40px rgba(0,217,255,0.08), inset 0 0 40px rgba(0,217,255,0.02)" }}>
          <HudCorners size={14} />

          {/* Top bar */}
          <div className="flex items-center justify-between px-6 py-3 border-b border-[#00D9FF]/10 bg-[#00D9FF]/3">
            <div className="flex items-center gap-3">
              <LiveBadge />
              <span className="font-orbitron text-[10px] tracking-widest text-white/40">QUARTER FINALS · BO3</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-orbitron text-[10px] tracking-widest text-[#00D9FF]/60">
                {String(elapsed.m).padStart(2, "0")}:{String(elapsed.s).padStart(2, "0")}
              </span>
              <span className="font-rajdhani text-xs text-white/30">MAP 3 · NUKETOWN</span>
            </div>
          </div>

          {/* Match content */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#00D9FF]/10">
            {/* Team 1 */}
            <div className="flex flex-col items-center justify-center py-10 px-8">
              <div className="w-20 h-20 rounded-full border-2 border-red-500/50 flex items-center justify-center mb-4 bg-red-500/5"
                style={{ boxShadow: "0 0 20px rgba(239,68,68,0.2)" }}>
                <span className="font-orbitron text-2xl font-black text-red-400">BTR</span>
              </div>
              <p className="font-orbitron text-xs font-bold text-white tracking-widest mb-1">BIGETRON RED</p>
              <p className="font-rajdhani text-xs text-white/30">Group B · Seed #1</p>
            </div>

            {/* Score */}
            <div className="flex flex-col items-center justify-center py-10 px-8 relative">
              <div className="flex items-center gap-6 mb-4">
                <span className="font-orbitron text-6xl font-black text-white" style={{ textShadow: "0 0 20px rgba(0,217,255,0.3)" }}>1</span>
                <div className="flex flex-col items-center">
                  <span className="font-orbitron text-[10px] tracking-widest text-[#00D9FF]/40 mb-1">VS</span>
                  <span className="w-px h-8 bg-[#00D9FF]/20" />
                </div>
                <span className="font-orbitron text-6xl font-black text-white" style={{ textShadow: "0 0 20px rgba(0,217,255,0.3)" }}>1</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00D9FF] animate-pulse" />
                <span className="font-orbitron text-[10px] tracking-widest text-[#00D9FF]">MAP: NUKETOWN</span>
                <span className="w-2 h-2 rounded-full bg-[#00D9FF] animate-pulse" />
              </div>
              <p className="font-rajdhani text-[10px] text-white/20 tracking-widest mt-2">DECIDING MAP</p>
            </div>

            {/* Team 2 */}
            <div className="flex flex-col items-center justify-center py-10 px-8">
              <div className="w-20 h-20 rounded-full border-2 border-[#00D9FF]/50 flex items-center justify-center mb-4 bg-[#00D9FF]/5"
                style={{ boxShadow: "0 0 20px rgba(0,217,255,0.15)" }}>
                <span className="font-orbitron text-2xl font-black text-[#00D9FF]">SNT</span>
              </div>
              <p className="font-orbitron text-xs font-bold text-white tracking-widest mb-1">SENTINEL X</p>
              <p className="font-rajdhani text-xs text-white/30">Group C · Seed #2</p>
            </div>
          </div>

          {/* Map history */}
          <div className="flex items-center justify-center gap-6 px-6 py-4 border-t border-[#00D9FF]/10 bg-black/20">
            {[
              { map: "NUKETOWN", score: "BTR 250-180 SNT", winner: "BTR", color: "text-red-400" },
              { map: "STANDOFF", score: "BTR 140-220 SNT", winner: "SNT", color: "text-[#00D9FF]" },
              { map: "RUST", score: "IN PROGRESS", winner: null, color: "text-yellow-400" },
            ].map((m, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <span className={`font-orbitron text-[9px] tracking-widest ${m.winner ? (i < 2 ? "text-white/60" : "text-yellow-400") : "text-white/30"}`}>{m.map}</span>
                <span className={`font-rajdhani text-[10px] ${m.color}`}>{m.score}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Other recent matches */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {[
            { t1: "RRQ HOSHI", t1tag: "RRQ", t2: "STEEL WOLF", t2tag: "STW", s1: 2, s2: 0, status: "complete", map: "ASCENSION" },
            { t1: "EVOS ESPORTS", t1tag: "EVS", t2: "VIPER SQUAD", t2tag: "VPS", s1: 2, s2: 1, status: "complete", map: "HIGHRISE" },
          ].map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="relative border border-white/5 bg-[#05070D]/50 flex items-center justify-between px-5 py-4 hover:border-[#00D9FF]/20 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#111827] flex items-center justify-center">
                  <span className="font-orbitron text-[9px] text-white/50 font-bold">{m.t1tag}</span>
                </div>
                <span className="font-rajdhani font-semibold text-sm text-white/70">{m.t1}</span>
              </div>
              <div className="text-center">
                <p className="font-orbitron font-black text-lg text-white">{m.s1} - {m.s2}</p>
                <p className="font-orbitron text-[8px] tracking-widest text-green-400">COMPLETE</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-rajdhani font-semibold text-sm text-white/70">{m.t2}</span>
                <div className="w-8 h-8 bg-[#111827] flex items-center justify-center">
                  <span className="font-orbitron text-[9px] text-white/50 font-bold">{m.t2tag}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── BRACKET SECTION ──────────────────────────────────────────────────────────

function BracketMatchCard({ match, isFinal = false }: { match: BracketMatch; isFinal?: boolean }) {
  const isPending = match.status === "pending";
  const isLive = match.status === "live";
  const borderColor = isLive ? "rgba(239,68,68,0.5)" : isPending ? "rgba(0,217,255,0.15)" : "rgba(0,217,255,0.3)";
  const glowShadow = isLive ? "0 0 12px rgba(239,68,68,0.15)" : isPending ? "none" : "0 0 12px rgba(0,217,255,0.08)";

  const TeamRow = ({ name, tag, score, isWinner }: { name: string; tag: string; score: number | null; isWinner: boolean }) => (
    <div className={`flex items-center justify-between px-2.5 py-1.5 ${isWinner ? "bg-[#00D9FF]/5" : ""}`}>
      <div className="flex items-center gap-2 min-w-0">
        <div className={`flex-shrink-0 w-5 h-5 flex items-center justify-center text-[7px] font-orbitron font-black ${isWinner ? "bg-[#00D9FF]/20 text-[#00D9FF]" : "bg-white/5 text-white/40"}`}>
          {tag.substring(0, 3)}
        </div>
        <span className={`font-rajdhani text-[11px] font-semibold truncate ${isPending && name === "TBD" ? "text-white/20" : isWinner ? "text-white" : "text-white/60"}`}
          style={{ maxWidth: isFinal ? 90 : 80 }}>
          {name}
        </span>
      </div>
      <span className={`font-orbitron text-sm font-black flex-shrink-0 ml-2 ${isWinner ? "text-[#00D9FF]" : "text-white/30"}`}>
        {score !== null ? score : isPending ? "—" : "—"}
      </span>
    </div>
  );

  return (
    <div className="relative overflow-hidden" style={{
      width: isFinal ? CW + 8 : CW,
      border: `1px solid ${borderColor}`,
      background: "#05070D",
      boxShadow: glowShadow,
    }}>
      {isLive && <div className="absolute top-0 left-0 right-0 h-[1px] bg-red-500/60" style={{ animation: "pulse 2s ease-in-out infinite" }} />}
      <div className="border-b border-white/5">
        <TeamRow name={match.team1} tag={match.tag1} score={match.score1}
          isWinner={match.winner === match.team1} />
      </div>
      <TeamRow name={match.team2} tag={match.tag2} score={match.score2}
        isWinner={match.winner === match.team2} />
      {isLive && (
        <div className="absolute top-1 right-1">
          <span className="text-[7px] font-orbitron text-red-400 tracking-wider flex items-center gap-0.5">
            <span className="w-1 h-1 rounded-full bg-red-500 animate-pulse" />LIVE
          </span>
        </div>
      )}
    </div>
  );
}

function BracketSection() {
  const [view, setView] = useState<"bracket" | "groups">("bracket");

  const groupData: Record<string, Team[]> = { A: [], B: [], C: [], D: [] };
  TEAMS.forEach(t => groupData[t.group].push(t));

  return (
    <section id="bracket" className="py-20 px-4 md:px-8 bg-[#05070D]">
      <div className="max-w-7xl mx-auto">
        <SectionLabel label="TOURNAMENT BRACKET" />
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <h2 className="font-orbitron text-2xl md:text-3xl font-bold text-white">
            ELIMINATION <span className="text-[#00D9FF]">BRACKET</span>
          </h2>
          <div className="flex gap-1">
            {(["bracket", "groups"] as const).map(v => (
              <button key={v} onClick={() => setView(v)}
                className={`px-4 py-2 font-orbitron text-[10px] tracking-widest transition-colors ${
                  view === v ? "bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/40" : "text-white/30 border border-white/10 hover:text-white/60"
                }`}>
                {v === "bracket" ? "BRACKET" : "GROUPS"}
              </button>
            ))}
          </div>
        </div>

        {view === "bracket" ? (
          <div className="overflow-x-auto pb-4">
            <div className="relative" style={{ width: SVG_TOTAL_W, height: SVG_H + 48 }}>
              {/* Round labels */}
              {[
                { label: "QUARTER FINALS", x: QF_X },
                { label: "SEMI FINALS", x: SF_X },
                { label: "GRAND FINAL", x: FIN_X },
                { label: "CHAMPION", x: CHAMP_X },
              ].map(({ label, x }) => (
                <div key={label} className="absolute top-0 font-orbitron text-[8px] tracking-widest text-white/30"
                  style={{ left: x, width: CW, textAlign: "center" }}>
                  {label}
                </div>
              ))}

              {/* QF Match Cards */}
              {QF_MATCHES.map((match, i) => (
                <div key={match.id} style={{ position: "absolute", top: QF_POS[i].top + 24, left: QF_X }}>
                  <BracketMatchCard match={match} />
                </div>
              ))}

              {/* SF Match Cards */}
              {SF_MATCHES.map((match, i) => (
                <div key={match.id} style={{ position: "absolute", top: SF_POS[i].top + 24, left: SF_X }}>
                  <BracketMatchCard match={match} />
                </div>
              ))}

              {/* Final Match Card */}
              <div style={{ position: "absolute", top: FIN_POS.top + 24, left: FIN_X }}>
                <BracketMatchCard match={FINAL_MATCH} isFinal />
              </div>

              {/* SVG Connector Lines */}
              <svg style={{ position: "absolute", top: 24, left: 0, width: SVG_TOTAL_W, height: SVG_H, pointerEvents: "none" }}>
                {/* QF → SF: upper pair (QF1 & QF2 → SF1) */}
                <line x1={QF_X + CW} y1={QF_POS[0].center} x2={MID1} y2={QF_POS[0].center} stroke="rgba(0,217,255,0.35)" strokeWidth="1" />
                <line x1={QF_X + CW} y1={QF_POS[1].center} x2={MID1} y2={QF_POS[1].center} stroke="rgba(0,217,255,0.35)" strokeWidth="1" />
                <line x1={MID1} y1={QF_POS[0].center} x2={MID1} y2={QF_POS[1].center} stroke="rgba(0,217,255,0.35)" strokeWidth="1" />
                <line x1={MID1} y1={SF_CENTER_Y[0]} x2={SF_X} y2={SF_CENTER_Y[0]} stroke="rgba(0,217,255,0.35)" strokeWidth="1" />

                {/* QF → SF: lower pair (QF3 & QF4 → SF2) */}
                <line x1={QF_X + CW} y1={QF_POS[2].center} x2={MID1} y2={QF_POS[2].center} stroke="rgba(0,217,255,0.35)" strokeWidth="1" />
                <line x1={QF_X + CW} y1={QF_POS[3].center} x2={MID1} y2={QF_POS[3].center} stroke="rgba(0,217,255,0.35)" strokeWidth="1" />
                <line x1={MID1} y1={QF_POS[2].center} x2={MID1} y2={QF_POS[3].center} stroke="rgba(0,217,255,0.35)" strokeWidth="1" />
                <line x1={MID1} y1={SF_CENTER_Y[1]} x2={SF_X} y2={SF_CENTER_Y[1]} stroke="rgba(0,217,255,0.35)" strokeWidth="1" />

                {/* SF → Final */}
                <line x1={SF_X + CW} y1={SF_CENTER_Y[0]} x2={MID2} y2={SF_CENTER_Y[0]} stroke="rgba(124,58,237,0.5)" strokeWidth="1" />
                <line x1={SF_X + CW} y1={SF_CENTER_Y[1]} x2={MID2} y2={SF_CENTER_Y[1]} stroke="rgba(124,58,237,0.5)" strokeWidth="1" />
                <line x1={MID2} y1={SF_CENTER_Y[0]} x2={MID2} y2={SF_CENTER_Y[1]} stroke="rgba(124,58,237,0.5)" strokeWidth="1" />
                <line x1={MID2} y1={FIN_CENTER_Y} x2={FIN_X} y2={FIN_CENTER_Y} stroke="rgba(124,58,237,0.5)" strokeWidth="1" />

                {/* Final → Champion */}
                <line x1={FIN_X + CW + 8} y1={FIN_CENTER_Y} x2={CHAMP_X} y2={FIN_CENTER_Y}
                  stroke="rgba(251,191,36,0.6)" strokeWidth="1.5" strokeDasharray="4 2" />

                {/* Connector dots */}
                {[
                  [MID1, SF_CENTER_Y[0]], [MID1, SF_CENTER_Y[1]],
                  [MID2, FIN_CENTER_Y],
                ].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="2" fill="#00D9FF" opacity="0.6" />
                ))}
              </svg>

              {/* Champion box */}
              <div style={{ position: "absolute", top: FIN_POS.top + 24 + FIN_CENTER_Y - 40, left: CHAMP_X }}>
                <div className="flex flex-col items-center justify-center gap-2 p-4 border border-yellow-500/30 bg-yellow-500/5"
                  style={{ width: 100, height: 80, boxShadow: "0 0 20px rgba(251,191,36,0.1)" }}>
                  <Trophy size={20} className="text-yellow-500" />
                  <span className="font-orbitron text-[8px] tracking-widest text-yellow-500">CHAMPION</span>
                  <span className="font-orbitron text-[9px] font-bold text-white/40">TBD</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Group Stage View */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {(["A", "B", "C", "D"] as const).map(g => (
              <motion.div key={g} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="border border-[#00D9FF]/15 bg-[#0B0F19] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 bg-[#00D9FF]/5 border-b border-[#00D9FF]/10">
                  <span className="font-orbitron text-[10px] tracking-widest text-white/50">GROUP</span>
                  <span className="font-orbitron text-xl font-black text-[#00D9FF]">{g}</span>
                </div>
                <div className="divide-y divide-white/5">
                  {groupData[g].sort((a, b) => a.rank - b.rank).map((team, i) => (
                    <div key={team.id} className={`flex items-center gap-3 px-4 py-2.5 ${i < 2 ? "bg-[#00D9FF]/3" : ""}`}>
                      <span className={`font-orbitron text-[10px] w-4 ${i < 2 ? "text-[#00D9FF]" : "text-white/20"}`}>{i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <p className={`font-rajdhani text-xs font-semibold truncate ${i < 2 ? "text-white" : "text-white/50"}`}>{team.name}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-orbitron text-[9px] text-green-400">{team.wins}W</span>
                        <span className="font-orbitron text-[9px] text-red-400">{team.losses}L</span>
                      </div>
                      {i < 2 && <span className="text-[8px] font-orbitron text-[#00D9FF]/50 tracking-wider">ADVAN</span>}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Format legend */}
        <div className="flex flex-wrap gap-6 mt-8 pt-6 border-t border-white/5">
          {[
            { color: "rgba(0,217,255,0.5)", label: "QUARTER FINALS" },
            { color: "rgba(124,58,237,0.5)", label: "SEMI FINALS" },
            { color: "rgba(251,191,36,0.6)", label: "GRAND FINAL" },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-2">
              <div className="w-8 h-px" style={{ background: color }} />
              <span className="font-orbitron text-[9px] tracking-widest text-white/30">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── MATCH SCHEDULE SECTION ───────────────────────────────────────────────────

function ScheduleSection() {
  const [filter, setFilter] = useState<"all" | "upcoming" | "live" | "completed">("all");
  const filtered = filter === "all" ? SCHEDULE : SCHEDULE.filter(m => m.status === filter);

  return (
    <section id="schedule" className="py-20 px-4 md:px-8 bg-[#0B0F19]">
      <div className="max-w-7xl mx-auto">
        <SectionLabel label="MATCH SCHEDULE" />
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <h2 className="font-orbitron text-2xl md:text-3xl font-bold text-white">
            SCHEDULE <span className="text-[#00D9FF]">& RESULTS</span>
          </h2>
          <div className="flex gap-1 flex-wrap">
            {(["all", "upcoming", "live", "completed"] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 font-orbitron text-[9px] tracking-widest transition-colors ${
                  filter === f ? "bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/40" : "text-white/30 border border-white/10 hover:text-white/60"
                }`}>
                {f.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {filtered.map((match, i) => (
            <motion.div key={match.id} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="relative group border border-white/5 bg-[#05070D] hover:border-[#00D9FF]/25 transition-all duration-200 overflow-hidden"
              style={{
                boxShadow: match.status === "live" ? "0 0 20px rgba(239,68,68,0.06)" : "none"
              }}>
              {match.status === "live" && <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-red-500" />}
              {match.status === "completed" && <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-green-500/50" />}

              <div className="flex flex-wrap items-center gap-4 px-5 py-4">
                {/* Time/Date */}
                <div className="flex flex-col items-center min-w-[56px]">
                  <span className="font-orbitron text-base font-bold text-white">{match.time}</span>
                  <span className="font-rajdhani text-[10px] text-white/30 tracking-widest">{match.date}</span>
                </div>

                {/* Divider */}
                <div className="w-px h-8 bg-white/5 hidden sm:block" />

                {/* Round */}
                <div className="hidden sm:block">
                  <span className="font-orbitron text-[9px] tracking-widest text-[#00D9FF]/50">{match.round}</span>
                </div>

                {/* Teams */}
                <div className="flex-1 flex items-center justify-center gap-4 min-w-0">
                  <span className="font-rajdhani font-semibold text-sm text-white/80 truncate text-right flex-1">{match.team1}</span>
                  <div className="flex-shrink-0 text-center">
                    {match.score ? (
                      <span className="font-orbitron text-base font-black text-white">{match.score}</span>
                    ) : (
                      <span className="font-orbitron text-xs text-white/20">{match.format}</span>
                    )}
                  </div>
                  <span className="font-rajdhani font-semibold text-sm text-white/80 truncate flex-1">{match.team2}</span>
                </div>

                {/* Maps */}
                <div className="hidden md:flex gap-1.5 flex-wrap">
                  {match.maps.slice(0, 3).map((map, mi) => (
                    <span key={mi} className="px-2 py-0.5 bg-white/5 border border-white/10 font-orbitron text-[8px] tracking-widest text-white/30">
                      {map}
                    </span>
                  ))}
                </div>

                {/* Status */}
                <div className="flex-shrink-0">
                  <StatusBadge status={match.status} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TEAM SHOWCASE ────────────────────────────────────────────────────────────

function TeamsSection() {
  const [groupFilter, setGroupFilter] = useState<"ALL" | "A" | "B" | "C" | "D">("ALL");
  const filtered = groupFilter === "ALL" ? TEAMS : TEAMS.filter(t => t.group === groupFilter);
  const sorted = [...filtered].sort((a, b) => a.rank - b.rank);

  return (
    <section id="teams" className="py-20 px-4 md:px-8 bg-[#05070D]">
      <div className="max-w-7xl mx-auto">
        <SectionLabel label="TEAM SHOWCASE" />
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="font-orbitron text-2xl md:text-3xl font-bold text-white">
              28 ELITE <span className="text-[#00D9FF]">TEAMS</span>
            </h2>
            <p className="font-rajdhani text-sm text-white/30 mt-1">Delta Force Mobile Championship Participants</p>
          </div>
          <div className="flex gap-1">
            {(["ALL", "A", "B", "C", "D"] as const).map(g => (
              <button key={g} onClick={() => setGroupFilter(g)}
                className={`px-3 py-1.5 font-orbitron text-[10px] tracking-widest transition-colors ${
                  groupFilter === g ? "bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/40" : "text-white/30 border border-white/10 hover:text-white/60"
                }`}>
                {g === "ALL" ? "ALL" : `GRP ${g}`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {sorted.map((team, i) => (
            <motion.div key={team.id}
              initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.03 }}
              className="group relative border border-white/5 bg-[#0B0F19] p-3 hover:border-[#00D9FF]/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              style={{ "--team-accent": team.accent } as React.CSSProperties}>
              <HudCorners size={6} color={team.accent} width={1} />

              {/* Rank badge */}
              <div className="flex items-center justify-between mb-3">
                <span className="font-orbitron text-[9px] text-white/20 font-bold">#{team.rank}</span>
                <span className="font-orbitron text-[8px] tracking-wider px-1.5 py-0.5 bg-white/5 text-white/20">GRP {team.group}</span>
              </div>

              {/* Avatar */}
              <div className="w-10 h-10 flex items-center justify-center mx-auto mb-3 rounded-sm"
                style={{ background: `${team.accent}15`, border: `1px solid ${team.accent}40` }}>
                <span className="font-orbitron text-[10px] font-black" style={{ color: team.accent }}>
                  {team.tag.substring(0, 3)}
                </span>
              </div>

              {/* Name */}
              <p className="font-rajdhani text-[11px] font-semibold text-white/80 text-center leading-tight mb-2 truncate">
                {team.name}
              </p>

              {/* Stats */}
              <div className="flex justify-between text-center">
                <div>
                  <p className="font-orbitron text-[9px] font-bold text-green-400">{team.wins}</p>
                  <p className="font-orbitron text-[7px] text-white/20">W</p>
                </div>
                <div>
                  <p className="font-orbitron text-[9px] font-bold text-red-400">{team.losses}</p>
                  <p className="font-orbitron text-[7px] text-white/20">L</p>
                </div>
                <div>
                  <p className="font-orbitron text-[9px] font-bold text-[#00D9FF]">{team.winrate.toFixed(0)}%</p>
                  <p className="font-orbitron text-[7px] text-white/20">WR</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── STANDINGS TABLE ──────────────────────────────────────────────────────────

type SortKey = "rank" | "wins" | "losses" | "points" | "winrate";

function StandingsSection() {
  const [sortKey, setSortKey] = useState<SortKey>("rank");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const sorted = [...TEAMS].sort((a, b) => {
    const av = a[sortKey], bv = b[sortKey];
    return sortDir === "asc" ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
  });

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setDir("asc"); }
    function setDir(fn: (d: "asc" | "desc") => "asc" | "desc") { setSortDir(fn); }
  };

  const SortIcon = ({ k }: { k: SortKey }) => sortKey !== k ? null : (
    sortDir === "asc" ? <ChevronUp size={10} className="text-[#00D9FF]" /> : <ChevronDown size={10} className="text-[#00D9FF]" />
  );

  const colBtn = (label: string, k: SortKey) => (
    <button onClick={() => toggleSort(k)}
      className="flex items-center gap-1 font-orbitron text-[9px] tracking-widest text-white/30 hover:text-white/60 transition-colors">
      {label}<SortIcon k={k} />
    </button>
  );

  return (
    <section id="standings" className="py-20 px-4 md:px-8 bg-[#0B0F19]">
      <div className="max-w-7xl mx-auto">
        <SectionLabel label="STANDINGS" />
        <h2 className="font-orbitron text-2xl md:text-3xl font-bold text-white mb-8">
          TOURNAMENT <span className="text-[#00D9FF]">STANDINGS</span>
        </h2>

        <div className="border border-[#00D9FF]/15 overflow-hidden">
          {/* Table header */}
          <div className="grid gap-4 px-5 py-3 bg-[#111827] border-b border-[#00D9FF]/10"
            style={{ gridTemplateColumns: "40px 1fr 80px 60px 60px 80px 80px" }}>
            <span className="font-orbitron text-[9px] tracking-widest text-white/20">RANK</span>
            <span className="font-orbitron text-[9px] tracking-widest text-white/30">TEAM</span>
            {colBtn("GROUP", "rank")}
            {colBtn("WIN", "wins")}
            {colBtn("LOSS", "losses")}
            {colBtn("POINTS", "points")}
            {colBtn("WIN RATE", "winrate")}
          </div>

          {/* Table rows */}
          <div className="divide-y divide-white/5">
            {sorted.map((team, i) => {
              const isTop3 = team.rank <= 3;
              const isQualified = team.rank <= 8;
              return (
                <motion.div key={team.id}
                  initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                  viewport={{ once: true }} transition={{ delay: Math.min(i * 0.02, 0.4) }}
                  className={`grid gap-4 px-5 py-3 items-center hover:bg-white/[0.02] transition-colors ${isTop3 ? "bg-[#00D9FF]/[0.025]" : ""}`}
                  style={{ gridTemplateColumns: "40px 1fr 80px 60px 60px 80px 80px" }}>

                  {/* Rank */}
                  <div className="flex items-center">
                    {isTop3 ? (
                      <span className={`font-orbitron text-sm font-black ${team.rank === 1 ? "text-yellow-400" : team.rank === 2 ? "text-gray-300" : "text-amber-600"}`}>
                        #{team.rank}
                      </span>
                    ) : (
                      <span className="font-orbitron text-xs text-white/30">#{team.rank}</span>
                    )}
                  </div>

                  {/* Team */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-7 h-7 flex-shrink-0 flex items-center justify-center text-[8px] font-orbitron font-black"
                      style={{ background: `${team.accent}20`, color: team.accent, border: `1px solid ${team.accent}40` }}>
                      {team.tag.substring(0, 3)}
                    </div>
                    <div className="min-w-0">
                      <p className={`font-rajdhani text-sm font-semibold truncate ${isQualified ? "text-white" : "text-white/50"}`}>{team.name}</p>
                      {isQualified && <p className="font-orbitron text-[7px] text-[#00D9FF]/50 tracking-widest">QUALIFIED</p>}
                    </div>
                  </div>

                  {/* Group */}
                  <span className="font-orbitron text-[10px] text-white/30 tracking-wider">GRP {team.group}</span>

                  {/* Win */}
                  <span className="font-orbitron text-xs font-bold text-green-400">{team.wins}</span>

                  {/* Loss */}
                  <span className="font-orbitron text-xs font-bold text-red-400">{team.losses}</span>

                  {/* Points */}
                  <span className={`font-orbitron text-xs font-bold ${isTop3 ? "text-[#00D9FF]" : "text-white/60"}`}>{team.points.toLocaleString()}</span>

                  {/* Winrate */}
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-[3px] bg-white/5 overflow-hidden" style={{ maxWidth: 40 }}>
                      <div className="h-full" style={{ width: `${team.winrate}%`, background: team.winrate >= 70 ? "#10B981" : team.winrate >= 50 ? "#F59E0B" : "#EF4444" }} />
                    </div>
                    <span className="font-orbitron text-[9px] text-white/40">{team.winrate.toFixed(1)}%</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-[#05070D] border-t border-[#00D9FF]/10 py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-3">
            <AnvaLogoMark size={52} />
            <p className="font-rajdhani text-xs text-white/20 tracking-widest text-center md:text-left">
              DELTA FORCE MOBILE CHAMPIONSHIP
            </p>
            <p className="font-orbitron text-[9px] text-white/10 tracking-widest">
              POWERED BY ANVA E-SPORT
            </p>
          </div>

          <div className="grid grid-cols-3 gap-12 text-center">
            {[
              { label: "TEAMS", val: "28" },
              { label: "PRIZE POOL", val: "$5K" },
              { label: "MATCHES", val: "47" },
            ].map(({ label, val }) => (
              <div key={label}>
                <p className="font-orbitron text-xl font-black text-[#00D9FF]">{val}</p>
                <p className="font-orbitron text-[8px] tracking-widest text-white/20 mt-1">{label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center md:items-end gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 border border-red-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              <span className="font-orbitron text-[9px] tracking-widest text-red-400">TOURNAMENT LIVE</span>
            </div>
            <p className="font-orbitron text-[8px] text-white/15 tracking-widest text-center">
              © 2024 ANVA E-SPORT · ALL RIGHTS RESERVED
            </p>
            <p className="font-rajdhani text-[10px] text-white/10">
              Community Event · Not affiliated with official publishers
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap justify-center gap-6">
          {["RULES", "CONTACT", "STREAM", "DISCORD", "INSTAGRAM"].map(link => (
            <button key={link} className="font-orbitron text-[8px] tracking-widest text-white/15 hover:text-white/40 transition-colors">
              {link}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("hero");

  const handleComplete = useCallback(() => setLoading(false), []);

  useEffect(() => {
    if (loading) return;
    const sectionIds = NAV_LINKS.map(l => l.id);
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.35 }
    );
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [loading]);

  return (
    <div className="min-h-screen bg-[#05070D] font-inter">
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={handleComplete} />}
      </AnimatePresence>

      {!loading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <Navbar active={activeSection} />
          <main>
            <HeroSection />
            <LiveMatchSection />
            <BracketSection />
            <ScheduleSection />
            <TeamsSection />
            <StandingsSection />
          </main>
          <Footer />
        </motion.div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: #05070D; }
        ::-webkit-scrollbar-thumb { background: rgba(0,217,255,0.2); border-radius: 2px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(0,217,255,0.4); }
        * { scrollbar-width: thin; scrollbar-color: rgba(0,217,255,0.2) #05070D; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
      `}</style>
    </div>
  );
}
