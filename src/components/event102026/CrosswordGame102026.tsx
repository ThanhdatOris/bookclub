"use client";

import {
  CrosswordRow,
  crossword102026Data,
  normalizeCrosswordAnswer,
} from "@/data/crossword102026";
import { soundManager } from "@/utils/crosswordAudio";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Award,
  Bookmark,
  BookOpen,
  Check,
  ChevronRight,
  Crown,
  Eye,
  Flower2,
  Heart,
  Lightbulb,
  Maximize2,
  Minimize2,
  Music2,
  PartyPopper,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import StageConfettiEffect from "./StageConfettiEffect";

export default function CrosswordGame102026() {
  const [hasStarted, setHasStarted] = useState(false);
  const [revealedRows, setRevealedRows] = useState<number[]>([]);
  const [revealedKeyLetters, setRevealedKeyLetters] = useState<number[]>([]);
  const [isKeywordSolved, setIsKeywordSolved] = useState(false);
  const [activeRowId, setActiveRowId] = useState<number | null>(null);
  const [userGuess, setUserGuess] = useState("");
  const [inputError, setInputError] = useState(false);
  const [showKeywordModal, setShowKeywordModal] = useState(false);
  const [keywordGuess, setKeywordGuess] = useState("");
  const [keywordError, setKeywordError] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [justSolvedRowId, setJustSolvedRowId] = useState<number | null>(null);

  // New SFX & Stage Effects States
  const [confettiBurstKey, setConfettiBurstKey] = useState(0);
  const [isPlayingDrumroll, setIsPlayingDrumroll] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState<number | null>(null);
  const [timerActive, setTimerActive] = useState(false);

  // Background Music Ref
  const bgAudioRef = useRef<HTMLAudioElement | null>(null);

  // Background Music setup
  useEffect(() => {
    const audio = new Audio("/audio/xtremefreddy-game-music-loop-7-145285.mp3");
    audio.loop = true;
    audio.volume = 0.25;
    bgAudioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  // Sync mute state with soundManager & background music
  useEffect(() => {
    soundManager.enabled = !isMuted;
    if (bgAudioRef.current) {
      bgAudioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Ensure fresh clean game session on load: clear stale progress from localStorage
  useEffect(() => {
    setActiveRowId(null);
    setRevealedRows([]);
    setRevealedKeyLetters([]);
    setIsKeywordSolved(false);
    try {
      localStorage.removeItem("crossword_102026_progress");
    } catch {}
  }, []);

  // Toggle background music
  const toggleMusic = () => {
    if (!bgAudioRef.current) return;
    if (isMusicPlaying) {
      bgAudioRef.current.pause();
      setIsMusicPlaying(false);
    } else {
      bgAudioRef.current.play().then(() => setIsMusicPlaying(true)).catch(() => {});
    }
  };

  // Start game handler
  const handleStartGame = () => {
    soundManager.playClick();
    soundManager.playWhoosh();
    setHasStarted(true);
    setActiveRowId(null);
    if (bgAudioRef.current && !isMuted) {
      bgAudioRef.current.play().then(() => setIsMusicPlaying(true)).catch(() => {});
    }
  };

  // Timer interval handling
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timerActive && timerSeconds !== null && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev === null || prev <= 1) {
            setTimerActive(false);
            soundManager.playTimeUp();
            return 0;
          }
          const nextVal = prev - 1;
          soundManager.playTick(nextVal <= 5);
          return nextVal;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerActive, timerSeconds]);

  const startTimer = (seconds: number) => {
    soundManager.playClick();
    setTimerSeconds(seconds);
    setTimerActive(true);
    soundManager.playTick(false);
  };

  const toggleTimerPause = () => {
    soundManager.playClick();
    setTimerActive((prev) => !prev);
  };

  // Confetti cannon trigger
  const triggerConfettiBurst = () => {
    soundManager.playCannonPop();
    setConfettiBurstKey((prev) => prev + 1);
  };

  // Drumroll toggle
  const toggleDrumroll = () => {
    if (isPlayingDrumroll) {
      soundManager.stopDrumroll();
      setIsPlayingDrumroll(false);
    } else {
      soundManager.playDrumroll(4);
      setIsPlayingDrumroll(true);
      setTimeout(() => setIsPlayingDrumroll(false), 4000);
    }
  };

  // Applause trigger
  const triggerApplause = () => {
    soundManager.playApplause(3.5);
  };

  const saveProgress = (_newRows: number[], _newKeys: number[], _solvedKeyword: boolean) => {
    // Intentionally keep progress in component memory only during live stage presentation
    // to prevent unwanted pre-revealed rows across page reloads.
  };

  const activeRow: CrosswordRow | undefined = crossword102026Data.rows.find(
    (r) => r.id === activeRowId
  );

  // Fullscreen toggle
  const toggleFullscreen = () => {
    soundManager.playClick();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // Check row answer
  const handleCheckRowAnswer = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!activeRow) return;

    const normalized = normalizeCrosswordAnswer(userGuess);
    if (normalized === activeRow.answerRaw) {
      revealRow(activeRow.id);
      setUserGuess("");
      setInputError(false);
    } else {
      soundManager.playWrong();
      setInputError(true);
      setTimeout(() => setInputError(false), 1400);
    }
  };

  const revealRow = (rowId: number) => {
    if (isPlayingDrumroll) {
      soundManager.stopDrumroll();
      setIsPlayingDrumroll(false);
    }
    setTimerActive(false);

    if (!revealedRows.includes(rowId)) {
      const updatedRows = [...revealedRows, rowId];
      const updatedKeys = revealedKeyLetters.includes(rowId)
        ? revealedKeyLetters
        : [...revealedKeyLetters, rowId];
      setRevealedRows(updatedRows);
      setRevealedKeyLetters(updatedKeys);
      setJustSolvedRowId(rowId);
      setTimeout(() => setJustSolvedRowId(null), 3000);

      // Play sequential flip sound for each letter in this row
      const targetRow = crossword102026Data.rows.find((r) => r.id === rowId);
      if (targetRow) {
        targetRow.letters.forEach((_, idx) => {
          setTimeout(() => {
            soundManager.playFlip(idx);
          }, idx * 60);
        });
      }

      const allSolved = updatedRows.length === crossword102026Data.rows.length;
      if (allSolved) {
        soundManager.playVictory();
        setIsKeywordSolved(true);
        setShowCelebration(true);
      } else {
        triggerConfettiBurst();
        soundManager.playCorrect();
      }
      saveProgress(updatedRows, updatedKeys, allSolved || isKeywordSolved);
    }
  };

  const revealKeyLetter = (rowId: number) => {
    soundManager.playHint();
    if (!revealedKeyLetters.includes(rowId)) {
      const updatedKeys = [...revealedKeyLetters, rowId];
      setRevealedKeyLetters(updatedKeys);
      saveProgress(revealedRows, updatedKeys, isKeywordSolved);
    }
  };

  // Check vertical keyword
  const handleCheckKeyword = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const normalized = normalizeCrosswordAnswer(keywordGuess);
    if (normalized === crossword102026Data.verticalKeywordRaw) {
      solveAllKeyword();
    } else {
      soundManager.playWrong();
      setKeywordError(true);
      setTimeout(() => setKeywordError(false), 1400);
    }
  };

  const solveAllKeyword = () => {
    if (isPlayingDrumroll) {
      soundManager.stopDrumroll();
      setIsPlayingDrumroll(false);
    }
    setTimerActive(false);
    soundManager.playVictory();
    setIsKeywordSolved(true);
    const allRowIds = crossword102026Data.rows.map((r) => r.id);
    setRevealedRows(allRowIds);
    setRevealedKeyLetters(allRowIds);
    setShowKeywordModal(false);
    setKeywordGuess("");
    setKeywordError(false);
    setShowCelebration(true);
    saveProgress(allRowIds, allRowIds, true);
  };

  // Reset
  const handleResetGame = () => {
    soundManager.playClick();
    if (window.confirm("Làm mới lại toàn bộ bảng ô chữ trên màn hình?")) {
      setRevealedRows([]);
      setRevealedKeyLetters([]);
      setIsKeywordSolved(false);
      setActiveRowId(null);
      setUserGuess("");
      setShowCelebration(false);
      setJustSolvedRowId(null);
      setTimerSeconds(null);
      setTimerActive(false);
      try {
        localStorage.removeItem("crossword_102026_progress");
      } catch {}
    }
  };

  const handleNextRow = () => {
    soundManager.playWhoosh();
    if (!activeRowId) return;
    const nextId = activeRowId < 12 ? activeRowId + 1 : 1;
    setActiveRowId(nextId);
    setUserGuess("");
    setInputError(false);
    setTimerSeconds(null);
    setTimerActive(false);
  };

  const handleOpenRowModal = (id: number) => {
    if (!hasStarted) return;
    soundManager.playWhoosh();
    setActiveRowId(id);
    setUserGuess("");
    setInputError(false);
    setTimerSeconds(null);
    setTimerActive(false);
  };

  // MC Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept when typing in text inputs or before start
      if (
        !hasStarted ||
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        if (e.key === "Escape") {
          setActiveRowId(null);
          setShowKeywordModal(false);
        }
        return;
      }

      if (e.key === "Escape") {
        setActiveRowId(null);
        setShowKeywordModal(false);
        setShowCelebration(false);
      } else if (e.key.toLowerCase() === "c") {
        triggerConfettiBurst();
      } else if (e.key.toLowerCase() === "d") {
        toggleDrumroll();
      } else if (e.key.toLowerCase() === "a") {
        triggerApplause();
      } else if (e.key.toLowerCase() === "m") {
        setIsMuted((prev) => !prev);
      } else if (e.key.toLowerCase() === "f") {
        toggleFullscreen();
      } else if (e.key.toLowerCase() === "t") {
        if (activeRowId) {
          startTimer(15);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasStarted, activeRowId, isPlayingDrumroll]);

  return (
    <div className="min-h-screen lg:h-screen lg:max-h-screen w-full bg-[#050814] text-white selection:bg-pink-500 selection:text-white relative overflow-x-hidden lg:overflow-hidden font-sans flex flex-col justify-between">
      {/* ============================================================ */}
      {/* GRAND STAGE INTRO START OVERLAY                              */}
      {/* ============================================================ */}
      <AnimatePresence>
        {!hasStarted && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(12px)" }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className={`fixed inset-0 z-[120] bg-[#050814]/95 backdrop-blur-2xl flex items-center justify-center p-4 overflow-hidden select-none ${
              hasStarted ? "pointer-events-none" : ""
            }`}
          >
            {/* Dramatic Ambient Stage Lights for Intro */}
            <div className="absolute top-1/4 left-1/4 w-[650px] h-[650px] bg-pink-600/20 rounded-full blur-[160px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[650px] h-[650px] bg-indigo-600/20 rounded-full blur-[160px] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-amber-500/15 rounded-full blur-[180px] pointer-events-none" />

            {/* Floating Themed Icons on Intro Screen */}
            <div className="absolute -top-16 -left-16 text-pink-500 opacity-10 pointer-events-none">
              <BookOpen className="w-96 h-96 stroke-[0.8]" />
            </div>
            <div className="absolute -bottom-16 -right-16 text-amber-400 opacity-10 pointer-events-none">
              <Crown className="w-96 h-96 stroke-[0.8]" />
            </div>

            {/* Center Hero Card */}
            <div className="relative z-10 max-w-3xl w-full text-center flex flex-col items-center">
              {/* Event Tag Badge */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-500/20 via-rose-500/20 to-amber-500/20 border border-pink-400/40 text-pink-200 text-xs sm:text-sm font-extrabold tracking-widest uppercase mb-6 shadow-lg shadow-pink-500/10 whitespace-nowrap"
              >
                <Flower2 className="w-4 h-4 text-pink-400 animate-spin" style={{ animationDuration: "12s" }} />
                <span>HỌP MẶT KỶ NIỆM NGÀY PHỤ NỮ VIỆT NAM 20/10</span>
                <Sparkles className="w-4 h-4 text-amber-300" />
              </motion.div>

              {/* Glowing Crown Avatar */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.15 }}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-tr from-pink-600 via-rose-500 to-amber-400 p-[2px] shadow-2xl shadow-pink-500/40 mb-5 relative group"
              >
                <div className="w-full h-full rounded-[22px] bg-[#0b1226] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-amber-500/20 animate-pulse" />
                  <Crown className="w-10 h-10 sm:w-12 sm:h-12 text-amber-300 relative z-10" />
                </div>
              </motion.div>

              {/* Grand Main Title - Clean Symmetrical Two Lines */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="font-black font-serif text-white tracking-tight uppercase leading-[1.15]"
                style={{ fontSize: "clamp(2rem, 5.5vw, 3.75rem)" }}
              >
                <span className="block whitespace-nowrap">TRÒ CHƠI Ô CHỮ</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-300 to-rose-400 whitespace-nowrap mt-1">
                  BÍ MẬT 20/10
                </span>
              </motion.h1>

              {/* Rules & Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="text-sm sm:text-base md:text-lg text-blue-100/80 font-medium max-w-xl mx-auto mt-4 mb-8 leading-relaxed"
              >
                Khám phá <strong className="text-amber-300">12 mảnh ghép hàng ngang</strong> chứa đựng các câu đố về văn hóa, ẩm thực & tri thức để giải mã <strong className="text-pink-300">Từ khóa hàng dọc đặc biệt</strong> tôn vinh Phụ nữ Việt Nam!
              </motion.p>

              {/* Start Button */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", damping: 15, stiffness: 220, delay: 0.45 }}
              >
                <button
                  type="button"
                  onClick={handleStartGame}
                  className="group relative inline-flex items-center gap-3 px-8 sm:px-12 py-4 sm:py-5 rounded-full bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 hover:from-pink-500 hover:to-amber-400 text-white font-black text-base sm:text-xl uppercase tracking-wider shadow-2xl shadow-pink-500/40 hover:shadow-pink-500/60 active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-white group-hover:scale-110 transition-transform" />
                  <span>BẮT ĐẦU TRÒ CHƠI</span>
                  <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-200 group-hover:rotate-45 transition-transform" />
                </button>
              </motion.div>

              {/* Host Tag */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex items-center gap-2 mt-8 text-xs text-white/50 font-mono tracking-wider"
              >
                <span>CLB Sinh viên Yêu thích Sách CTUT</span>
                <span>•</span>
                <span>Hội trường A (HT.A)</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* High-Performance Canvas Stage Confetti Cannons */}
      {(showCelebration || confettiBurstKey > 0) && (
        <StageConfettiEffect
          mode={showCelebration ? "victory" : "burst"}
          durationSeconds={showCelebration ? 16 : 3}
          triggerKey={confettiBurstKey}
        />
      )}

      {/* Ambient background stage lights */}
      <div className="fixed -top-40 left-1/3 w-[800px] h-[800px] bg-indigo-600/12 rounded-full blur-[150px] pointer-events-none" />
      <div className="fixed -bottom-40 right-1/4 w-[800px] h-[800px] bg-pink-600/12 rounded-full blur-[150px] pointer-events-none" />

      {/* ============================================================ */}
      {/* ATMOSPHERIC ENLARGED BLURRED OUTLINE THEME ICONS             */}
      {/* ============================================================ */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
        {/* Top-Left: Large Open Book (BookClub) */}
        <motion.div
          animate={{ y: [0, -14, 0], rotate: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }}
          className="absolute -top-14 -left-14 text-pink-400 opacity-[0.045] blur-[0.5px]"
        >
          <BookOpen className="w-80 h-80 stroke-[0.8]" />
        </motion.div>

        {/* Top-Right: Flower 20/10 */}
        <motion.div
          animate={{ y: [0, 16, 0], rotate: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }}
          className="absolute -top-12 -right-12 text-rose-300 opacity-[0.045] blur-[0.5px]"
        >
          <Flower2 className="w-72 h-72 stroke-[0.8]" />
        </motion.div>

        {/* Middle-Left: Loving Heart */}
        <motion.div
          animate={{ scale: [1, 1.06, 1], rotate: [-8, -4, -8] }}
          transition={{ repeat: Infinity, duration: 19, ease: "easeInOut" }}
          className="absolute top-1/3 -left-16 text-pink-400 opacity-[0.04] blur-[0.5px]"
        >
          <Heart className="w-64 h-64 stroke-[0.8]" />
        </motion.div>

        {/* Middle-Right: Sparkles */}
        <motion.div
          animate={{ rotate: [0, 18, 0], y: [0, -12, 0] }}
          transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}
          className="absolute top-1/2 -right-14 text-amber-300 opacity-[0.045] blur-[0.5px]"
        >
          <Sparkles className="w-64 h-64 stroke-[0.8]" />
        </motion.div>

        {/* Bottom-Left: Bookmark Tri thức */}
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 20, ease: "easeInOut" }}
          className="absolute -bottom-16 left-1/4 text-indigo-400 opacity-[0.04] blur-[0.5px]"
        >
          <Bookmark className="w-60 h-60 stroke-[0.8]" />
        </motion.div>

        {/* Bottom-Right: Queen Crown */}
        <motion.div
          animate={{ y: [0, 14, 0], rotate: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 17, ease: "easeInOut" }}
          className="absolute -bottom-14 -right-14 text-amber-400 opacity-[0.04] blur-[0.5px]"
        >
          <Crown className="w-80 h-80 stroke-[0.8]" />
        </motion.div>
      </div>

      {/* ============================================================ */}
      {/* COMPACT STAGE CONTROL HEADER WITH MC SOUNDBOARD               */}
      {/* ============================================================ */}
      <header className="shrink-0 z-40 bg-[#050814]/95 backdrop-blur-md border-b border-white/10 px-3 sm:px-6 py-2.5">
        <div className="w-full flex flex-wrap items-center justify-between gap-2.5">
          {/* Left: Back & Title */}
          <div className="flex items-center gap-3">
            <Link
              href="/102026"
              onClick={() => soundManager.playClick()}
              className="inline-flex items-center gap-1.5 text-xs text-white/75 hover:text-white bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-full transition-colors shrink-0"
              title="Quay lại trang sự kiện"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-medium">Sự kiện</span>
            </Link>

            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-pink-500 animate-ping" />
                <h1 className="text-sm sm:text-base md:text-lg font-black font-serif text-white tracking-wide uppercase">
                  Ô CHỮ BÍ MẬT 20/10
                </h1>
                <span className="hidden md:inline-block text-[11px] font-semibold text-pink-300/80 bg-pink-500/10 border border-pink-400/20 px-2 py-0.5 rounded-full">
                  Màn Chiếu Sân Khấu HTA
                </span>
              </div>
            </div>
          </div>

          {/* Center: Stage Vertical Keyword Display Banner */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-gradient-to-r from-amber-500/15 via-pink-500/15 to-indigo-500/15 border border-amber-400/30">
            <Crown className="w-4 h-4 text-amber-300 shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-amber-200 hidden sm:inline">
              TỪ KHÓA DỌC:
            </span>
            <div className="flex items-center gap-1 font-mono font-black text-xs sm:text-sm">
              {isKeywordSolved ? (
                <motion.span
                  initial={{ scale: 0.9 }}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-300 to-yellow-200 font-extrabold tracking-wider"
                >
                  {crossword102026Data.verticalKeyword}
                </motion.span>
              ) : (
                crossword102026Data.rows.map((row) => {
                  const isRevealed =
                    revealedRows.includes(row.id) || revealedKeyLetters.includes(row.id);
                  return (
                    <span
                      key={row.id}
                      className={`w-5 sm:w-6 h-6 rounded flex items-center justify-center text-xs transition-all ${
                        isRevealed
                          ? "bg-amber-400 text-gray-950 font-black shadow-sm"
                          : "bg-white/10 text-white/30 border border-white/15"
                      }`}
                    >
                      {isRevealed ? row.keyLetter : "?"}
                    </span>
                  );
                })
              )}
            </div>
          </div>

          {/* Right: Stage Action Buttons & MC Soundboard */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* MC SFX Soundboard Quick Buttons */}
            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10">
              {/* Drumroll */}
              <button
                type="button"
                onClick={toggleDrumroll}
                className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all flex items-center gap-1 ${
                  isPlayingDrumroll
                    ? "bg-amber-400 text-gray-950 font-black shadow-md shadow-amber-400/50 animate-pulse"
                    : "text-amber-300/80 hover:text-amber-200 hover:bg-white/10"
                }`}
                title="Phím [D]: Bật/Tắt tiếng trống dồn hồi hộp trước khi mở đáp án"
              >
                <span>🥁</span>
                <span className="hidden xl:inline text-[11px]">Hồi hộp</span>
              </button>

              {/* Applause */}
              <button
                type="button"
                onClick={triggerApplause}
                className="px-2.5 py-1 rounded-full text-xs font-bold text-emerald-300/80 hover:text-emerald-200 hover:bg-white/10 transition-all flex items-center gap-1 active:scale-95"
                title="Phím [A]: Phát tiếng vỗ tay rộn rã cổ vũ"
              >
                <span>👏</span>
                <span className="hidden xl:inline text-[11px]">Vỗ tay</span>
              </button>

              {/* Confetti Cannon */}
              <button
                type="button"
                onClick={triggerConfettiBurst}
                className="px-2.5 py-1 rounded-full text-xs font-bold text-pink-300 hover:text-pink-100 hover:bg-pink-500/20 transition-all flex items-center gap-1 active:scale-95"
                title="Phím [C]: Bắn pháo giấy sân khấu hai góc"
              >
                <PartyPopper className="w-3 h-3 text-pink-400" />
                <span className="hidden xl:inline text-[11px]">Bắn pháo</span>
              </button>
            </div>

            {/* Guess Keyword Button */}
            <button
              onClick={() => {
                soundManager.playClick();
                setShowKeywordModal(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-amber-500 via-rose-500 to-pink-600 hover:from-amber-400 hover:to-pink-500 text-white font-extrabold text-xs rounded-full shadow-lg shadow-pink-500/25 active:scale-95 transition-all"
            >
              <Trophy className="w-3.5 h-3.5 text-yellow-200" />
              <span>Đoán từ khóa</span>
            </button>

            {/* Quick solve all for MC */}
            <button
              onClick={solveAllKeyword}
              className="hidden 2xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-indigo-950 hover:bg-indigo-900 border border-indigo-400/30 text-xs text-indigo-200 hover:text-white transition-colors"
              title="Mở toàn bộ ô chữ cho sân khấu"
            >
              <Zap className="w-3 h-3 text-amber-300" />
              <span>Mở hết</span>
            </button>

            {/* Background Music Toggle */}
            <button
              onClick={toggleMusic}
              className={`p-1.5 rounded-full border transition-colors ${
                isMusicPlaying
                  ? "bg-pink-500/25 border-pink-400/60 text-pink-300 shadow-md shadow-pink-500/20"
                  : "bg-white/5 hover:bg-white/10 border-white/10 text-white/50 hover:text-white"
              }`}
              title={isMusicPlaying ? "Tắt nhạc nền (Game Loop)" : "Bật nhạc nền (Game Loop)"}
            >
              <Music2 className={`w-4 h-4 ${isMusicPlaying ? "text-pink-300 animate-pulse" : ""}`} />
            </button>

            {/* Sound Toggle (SFX) */}
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`p-1.5 rounded-full border transition-colors ${
                isMuted
                  ? "bg-rose-500/20 border-rose-400/40 text-rose-300"
                  : "bg-white/5 hover:bg-white/10 border-white/10 text-white/70 hover:text-white"
              }`}
              title={isMuted ? "Phím [M]: Bật âm thanh hiệu ứng (SFX)" : "Phím [M]: Tắt âm thanh hiệu ứng (SFX)"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>

            {/* Fullscreen */}
            <button
              onClick={toggleFullscreen}
              className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors"
              title="Phím [F]: Bật/Tắt toàn màn hình máy chiếu"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            {/* Reset */}
            <button
              onClick={handleResetGame}
              className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors"
              title="Làm mới trò chơi"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* ============================================================ */}
      {/* FULL VIEWPORT STAGE CANVAS - CSS GRID 100% UNIFORM ALIGNMENT */}
      {/* ============================================================ */}
      <main className="flex-1 min-h-0 w-full px-2 sm:px-4 md:px-6 lg:px-8 py-1.5 sm:py-2 flex flex-col justify-between">
        <div className="w-full h-full flex flex-col justify-between bg-[#080d1e]/90 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-2 sm:p-3 md:p-4 border border-white/15 shadow-2xl relative">
          <div className="overflow-x-auto h-full flex flex-col justify-between">
            <div className="min-w-[700px] w-full h-full flex flex-col justify-between">
              {/* Header row */}
              <div className="grid grid-cols-[48px_repeat(15,minmax(0,1fr))] sm:grid-cols-[64px_repeat(15,minmax(0,1fr))] md:grid-cols-[72px_repeat(15,minmax(0,1fr))] gap-1 sm:gap-1.5 items-center pb-1 text-[11px] sm:text-xs font-mono font-extrabold text-white/40 select-none">
                <div className="text-center font-bold text-white/50">HÀNG</div>
                {Array.from({ length: crossword102026Data.totalCols }).map((_, cIdx) => {
                  const isKeyCol = cIdx === crossword102026Data.keyColIndex;
                  return (
                    <div
                      key={cIdx}
                      className={`text-center py-0.5 rounded text-[11px] sm:text-xs font-black tracking-wider transition-all ${
                        isKeyCol
                          ? "text-amber-300 bg-amber-400/25 border-2 border-amber-400/70 shadow-lg shadow-amber-400/20 ring-1 ring-amber-300/40"
                          : "text-white/30"
                      }`}
                    >
                      {isKeyCol ? "★ KHÓA" : cIdx + 1}
                    </div>
                  );
                })}
              </div>

              {/* 12 Crossword Rows */}
              <div className="flex-1 min-h-0 flex flex-col justify-between gap-1 sm:gap-1.5">
                {crossword102026Data.rows.map((row) => {
                  const isRowSolved = revealedRows.includes(row.id);
                  const isKeyRevealed = revealedKeyLetters.includes(row.id) || isRowSolved;
                  const isActive = activeRowId === row.id;
                  const isJustSolved = justSolvedRowId === row.id;

                  return (
                    <motion.div
                      key={row.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!hasStarted) return;
                        handleOpenRowModal(row.id);
                      }}
                      animate={
                        isJustSolved
                          ? { scale: [1, 1.015, 1], transition: { duration: 0.6 } }
                          : {}
                      }
                      className={`grid grid-cols-[48px_repeat(15,minmax(0,1fr))] sm:grid-cols-[64px_repeat(15,minmax(0,1fr))] md:grid-cols-[72px_repeat(15,minmax(0,1fr))] gap-1 sm:gap-1.5 items-stretch flex-1 min-h-[30px] sm:min-h-[36px] md:min-h-[42px] cursor-pointer p-0.5 rounded-xl transition-all relative ${
                        isJustSolved
                          ? "bg-emerald-500/25 ring-2 ring-emerald-400 shadow-xl shadow-emerald-500/30"
                          : isActive
                          ? "bg-gradient-to-r from-pink-500/20 via-indigo-500/15 to-transparent ring-2 ring-pink-400/80 shadow-md"
                          : "hover:bg-white/[0.04]"
                      }`}
                    >
                      {/* Row Selector Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!hasStarted) return;
                          handleOpenRowModal(row.id);
                        }}
                        className={`h-full w-full rounded-lg sm:rounded-xl flex items-center justify-center font-black text-xs sm:text-sm md:text-base transition-all shadow-sm ${
                          isRowSolved
                            ? "bg-emerald-500/25 text-emerald-300 border-2 border-emerald-400/60"
                            : "bg-white/10 text-white hover:bg-pink-600/30 border border-white/20 hover:border-pink-400/50"
                        }`}
                        title={`Bấm để mở Câu ${row.id}`}
                      >
                        {isRowSolved ? (
                          <Check className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 stroke-[3]" />
                        ) : (
                          <span>{row.id}</span>
                        )}
                      </button>

                      {/* 15 Evenly Aligned Cells */}
                      {Array.from({ length: crossword102026Data.totalCols }).map((_, colIdx) => {
                        const isKeyCol = colIdx === crossword102026Data.keyColIndex;
                        const letterIdx = colIdx - row.startCol;
                        const hasLetter = letterIdx >= 0 && letterIdx < row.letters.length;
                        const letter = hasLetter ? row.letters[letterIdx] : null;
                        const isThisKeyLetter = hasLetter && letterIdx === row.keyLetterIndex;

                        const isLetterRevealed =
                          isRowSolved || (isThisKeyLetter && isKeyRevealed);

                        if (!hasLetter) {
                          return (
                            <div
                              key={colIdx}
                              className={`h-full w-full rounded-lg sm:rounded-xl transition-colors ${
                                isKeyCol
                                  ? "bg-amber-400/[0.07] border-x border-amber-400/15"
                                  : "opacity-0 pointer-events-none"
                              }`}
                            />
                          );
                        }

                        return (
                          <div
                            key={colIdx}
                            className={`h-full w-full rounded-lg sm:rounded-xl flex items-center justify-center font-black text-sm sm:text-lg md:text-xl lg:text-2xl transition-all select-none relative shadow-sm ${
                              isLetterRevealed
                                ? isThisKeyLetter
                                  ? "bg-gradient-to-tr from-amber-400 via-amber-300 to-yellow-500 text-gray-950 font-black shadow-lg shadow-amber-500/40 ring-2 ring-amber-200"
                                  : "bg-gradient-to-br from-indigo-600 via-indigo-500 to-purple-600 text-white ring-1 ring-white/25"
                                : isThisKeyLetter
                                ? "bg-amber-500/25 border-2 border-amber-400/70 text-amber-300 shadow-[0_0_14px_rgba(251,191,36,0.25)] hover:bg-amber-500/35"
                                : "bg-white/10 border border-white/20 text-white/30 hover:bg-white/15"
                            }`}
                          >
                            {isLetterRevealed ? (
                              <motion.span
                                initial={{ rotateY: 90, opacity: 0, scale: 0.5 }}
                                animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                                transition={{
                                  duration: 0.35,
                                  delay: (letterIdx || 0) * 0.05,
                                  type: "spring",
                                  stiffness: 260,
                                }}
                              >
                                {letter}
                              </motion.span>
                            ) : isThisKeyLetter ? (
                              <span className="text-[10px] sm:text-xs font-mono text-amber-300/80 animate-pulse">
                                ★
                              </span>
                            ) : (
                              <span className="text-[10px] sm:text-xs font-mono text-white/20">•</span>
                            )}
                          </div>
                        );
                      })}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ============================================================ */}
      {/* GRAND STAGE QUESTION MODAL                                   */}
      {/* ============================================================ */}
      <AnimatePresence>
        {activeRow && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 25 }}
              transition={{ type: "spring", damping: 25, stiffness: 280 }}
              className="bg-[#0b1226] border-2 border-pink-400/40 rounded-3xl p-6 sm:p-9 max-w-4xl w-full shadow-2xl relative overflow-hidden text-white"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

              {/* Modal Top Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-white/15 relative z-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-500 to-indigo-600 text-white font-black text-xl flex items-center justify-center shadow-lg">
                    {activeRow.id}
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black font-serif text-white uppercase tracking-tight">
                      HÀNG NGANG SỐ {activeRow.id}
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs sm:text-sm font-bold text-pink-300 uppercase tracking-wider bg-pink-500/15 px-2.5 py-0.5 rounded-full border border-pink-400/30">
                        {activeRow.topic}
                      </span>
                      <span className="text-xs sm:text-sm font-extrabold text-amber-300 bg-amber-400/15 px-2.5 py-0.5 rounded-full border border-amber-400/30">
                        {activeRow.letters.length} CHỮ CÁI
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    soundManager.playClick();
                    setActiveRowId(null);
                    setUserGuess("");
                    setInputError(false);
                  }}
                  className="p-2 rounded-full text-white/60 hover:text-white bg-white/10 hover:bg-white/20 transition-colors"
                  title="Đóng câu hỏi"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Big Stage Question Text Box */}
              <div className="my-5 sm:my-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/10 via-white/5 to-white/[0.02] border border-white/20 shadow-inner relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <p className="text-xs sm:text-sm font-mono text-pink-300/80 uppercase tracking-widest font-bold">
                    CÂU HỎI DÀNH CHO KHÁN PHÒNG:
                  </p>

                  {/* Stage Question Countdown Timer Controls */}
                  <div className="flex items-center gap-2">
                    {timerSeconds !== null && (
                      <motion.div
                        animate={timerSeconds <= 5 ? { scale: [1, 1.08, 1] } : {}}
                        transition={{ repeat: Infinity, duration: 0.5 }}
                        className={`px-3 py-1 rounded-full font-mono font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md ${
                          timerSeconds <= 5
                            ? "bg-rose-600 text-white animate-pulse"
                            : "bg-amber-400 text-gray-950"
                        }`}
                      >
                        <Timer className="w-3.5 h-3.5" />
                        <span>{timerSeconds}s</span>
                        <span className="text-[10px] font-sans font-bold">
                          {timerSeconds === 0 ? "HẾT GIỜ!" : "còn lại"}
                        </span>
                      </motion.div>
                    )}

                    <div className="flex items-center gap-1 bg-white/10 p-0.5 rounded-full border border-white/15">
                      <button
                        type="button"
                        onClick={() => startTimer(15)}
                        className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${
                          timerSeconds === 15 && timerActive
                            ? "bg-pink-500 text-white"
                            : "text-white/80 hover:text-white hover:bg-white/15"
                        }`}
                        title="Đếm ngược 15 giây cho khán phòng"
                      >
                        15s
                      </button>
                      <button
                        type="button"
                        onClick={() => startTimer(30)}
                        className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${
                          timerSeconds === 30 && timerActive
                            ? "bg-pink-500 text-white"
                            : "text-white/80 hover:text-white hover:bg-white/15"
                        }`}
                        title="Đếm ngược 30 giây cho khán phòng"
                      >
                        30s
                      </button>
                      {timerSeconds !== null && (
                        <button
                          type="button"
                          onClick={toggleTimerPause}
                          className="p-1 rounded-full hover:bg-white/20 text-white transition-colors"
                          title={timerActive ? "Tạm dừng" : "Tiếp tục"}
                        >
                          {timerActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <blockquote className="text-xl sm:text-2xl md:text-3xl font-serif text-white font-normal leading-relaxed whitespace-pre-line italic text-balance">
                  &ldquo;{activeRow.question}&rdquo;
                </blockquote>
              </div>

              {/* Visual Letter Slot Preview in Modal */}
              <div className="mb-5 p-4 rounded-2xl bg-black/40 border border-white/10 flex flex-col items-center gap-2 relative z-10">
                <p className="text-xs font-mono text-white/50 uppercase tracking-wider">
                  Ô chữ hàng này ({activeRow.letters.length} ký tự):
                </p>
                <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
                  {activeRow.letters.map((letter, lIdx) => {
                    const isRowSolved = revealedRows.includes(activeRow.id);
                    const isThisKey = lIdx === activeRow.keyLetterIndex;
                    const isKeyRev = revealedKeyLetters.includes(activeRow.id) || isRowSolved;
                    const isRev = isRowSolved || (isThisKey && isKeyRev);

                    return (
                      <div
                        key={lIdx}
                        className={`w-9 sm:w-12 h-10 sm:h-14 rounded-xl flex items-center justify-center font-black text-sm sm:text-xl transition-all ${
                          isRev
                            ? isThisKey
                              ? "bg-gradient-to-tr from-amber-400 to-yellow-500 text-gray-950 shadow-md ring-2 ring-amber-200"
                              : "bg-gradient-to-br from-indigo-600 to-purple-600 text-white ring-1 ring-white/30"
                            : isThisKey
                            ? "bg-amber-400/20 border-2 border-amber-400 text-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.25)]"
                            : "bg-white/10 border border-white/20 text-white/30"
                        }`}
                      >
                        {isRev ? letter : isThisKey ? "★" : "_"}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Solved state view OR MC Input & Reveal Controls */}
              {revealedRows.includes(activeRow.id) ? (
                <div className="p-5 rounded-2xl bg-emerald-500/20 border-2 border-emerald-400/40 text-center space-y-3 relative z-10">
                  <div className="inline-flex items-center gap-2 text-sm font-extrabold text-emerald-400 uppercase tracking-wider">
                    <Check className="w-5 h-5" />
                    <span>CHÍNH XÁC! ĐÁP ÁN ĐÃ ĐƯỢC MỞ</span>
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-black font-serif text-white tracking-wider">
                    {activeRow.answerDisplay}
                  </h3>
                  <div className="flex items-center justify-center gap-2 text-sm text-emerald-200">
                    <span>Ký tự thuộc từ khóa hàng dọc:</span>
                    <span className="w-8 h-8 rounded-lg bg-amber-400 text-gray-950 font-black flex items-center justify-center text-lg shadow">
                      {activeRow.keyLetter}
                    </span>
                  </div>

                  <div className="pt-2 flex justify-center gap-3">
                    <button
                      onClick={() => {
                        soundManager.playClick();
                        setActiveRowId(null);
                      }}
                      className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm transition-all"
                    >
                      Đóng popup
                    </button>
                    {activeRow.id < 12 && (
                      <button
                        onClick={handleNextRow}
                        className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-lg transition-all"
                      >
                        <span>Câu kế tiếp ({activeRow.id + 1})</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                /* MC Stage Control Actions */
                <form onSubmit={handleCheckRowAnswer} className="space-y-4 relative z-10">
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-white/80 mb-2">
                      Nhập đáp án của khán giả (tùy chọn hoặc bấm mở trực tiếp):
                    </label>
                    <motion.div
                      animate={inputError ? { x: [-10, 10, -8, 8, -4, 4, 0] } : {}}
                      transition={{ duration: 0.4 }}
                      className="relative"
                    >
                      <input
                        type="text"
                        autoFocus
                        value={userGuess}
                        onChange={(e) => setUserGuess(e.target.value)}
                        placeholder="Nhập câu trả lời..."
                        className={`w-full px-5 py-3.5 sm:py-4 rounded-2xl bg-white/10 border text-white placeholder-white/30 text-base sm:text-lg font-bold tracking-wide focus:outline-none transition-all ${
                          inputError
                            ? "border-rose-500 ring-2 ring-rose-500/40 bg-rose-950/30"
                            : "border-white/25 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/30"
                        }`}
                      />
                    </motion.div>
                    {inputError && (
                      <p className="text-sm text-rose-400 font-semibold mt-1.5 flex items-center gap-1.5">
                        <X className="w-4 h-4" />
                        <span>Chưa chính xác! Thử lại đáp án khác.</span>
                      </p>
                    )}
                  </div>

                  {/* Big Action Buttons with Drumroll Suspense */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 pt-2">
                    <button
                      type="submit"
                      className="py-3.5 sm:py-4 px-4 rounded-2xl bg-gradient-to-r from-pink-600 via-rose-500 to-indigo-600 hover:from-pink-500 hover:to-indigo-500 font-extrabold text-xs sm:text-sm uppercase tracking-wider text-white shadow-xl shadow-pink-600/30 transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      <span>Kiểm tra</span>
                    </button>

                    <button
                      type="button"
                      onClick={toggleDrumroll}
                      className={`py-3.5 sm:py-4 px-4 rounded-2xl border-2 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 ${
                        isPlayingDrumroll
                          ? "bg-amber-400 text-gray-950 border-amber-300 animate-pulse shadow-lg shadow-amber-400/50"
                          : "bg-white/5 hover:bg-amber-500/20 text-amber-300 border-amber-400/40"
                      }`}
                      title="Bật/Tắt tiếng trống dồn hồi hộp trước khi mở đáp án"
                    >
                      <span>🥁</span>
                      <span>{isPlayingDrumroll ? "Dừng trống" : "Trống hồi hộp"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => revealKeyLetter(activeRow.id)}
                      className="py-3.5 sm:py-4 px-4 rounded-2xl bg-amber-500/25 hover:bg-amber-500/35 border-2 border-amber-400/50 text-amber-200 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
                      title="Mở riêng 1 chữ cái ở cột vàng"
                    >
                      <Lightbulb className="w-4 h-4 text-amber-300" />
                      <span>Gợi ý chữ khóa</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => revealRow(activeRow.id)}
                      className="py-3.5 sm:py-4 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2"
                      title="Mở đáp án hàng ngang ngay lập tức"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Mở đáp án</span>
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ============================================================ */}
      {/* GUESS VERTICAL KEYWORD MODAL                                 */}
      {/* ============================================================ */}
      <AnimatePresence>
        {showKeywordModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-[#0f172a] border-2 border-amber-400/50 rounded-3xl p-6 sm:p-9 max-w-lg w-full shadow-2xl relative text-center"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-tr from-amber-500 to-pink-500 flex items-center justify-center text-white shadow-xl shadow-pink-500/30 mb-3 animate-pulse">
                <Crown className="w-8 h-8 text-yellow-200" />
              </div>

              <h3 className="text-2xl font-black font-serif text-white">
                ĐOÁN TỪ KHÓA HÀNG DỌC
              </h3>
              <p className="text-sm text-amber-200/90 mt-2 max-w-sm mx-auto leading-relaxed">
                {crossword102026Data.verticalKeywordClue}
              </p>

              <form onSubmit={handleCheckKeyword} className="mt-6 space-y-4">
                <motion.div
                  animate={keywordError ? { x: [-10, 10, -8, 8, -4, 4, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  <input
                    type="text"
                    autoFocus
                    value={keywordGuess}
                    onChange={(e) => setKeywordGuess(e.target.value)}
                    placeholder="Nhập từ khóa 12 chữ cái..."
                    className={`w-full px-5 py-4 rounded-2xl bg-white/10 border text-white placeholder-white/30 text-lg font-black tracking-widest text-center uppercase focus:outline-none transition-all ${
                      keywordError
                        ? "border-rose-500 ring-2 ring-rose-500/40 bg-rose-950/30"
                        : "border-amber-400/60 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30"
                    }`}
                  />
                </motion.div>
                {keywordError && (
                  <p className="text-sm text-rose-400 font-bold">
                    Chưa chính xác! Khán giả có thể tiếp tục mở các hàng ngang.
                  </p>
                )}

                <div className="flex gap-2.5 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-500 via-pink-500 to-indigo-600 font-extrabold text-sm uppercase tracking-wider text-white shadow-xl transition-all active:scale-95"
                  >
                    Xác nhận
                  </button>
                  <button
                    type="button"
                    onClick={solveAllKeyword}
                    className="py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                    title="Dành cho MC mở thẳng từ khóa"
                  >
                    Mở luôn
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setShowKeywordModal(false);
                      setKeywordGuess("");
                      setKeywordError(false);
                    }}
                    className="py-3.5 px-5 rounded-2xl bg-white/10 hover:bg-white/15 text-white/70 text-sm font-semibold"
                  >
                    Hủy
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ============================================================ */}
      {/* VICTORY CELEBRATION MODAL                                    */}
      {/* ============================================================ */}
      <AnimatePresence>
        {showCelebration && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/90 backdrop-blur-lg">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 25 }}
              className="bg-gradient-to-br from-indigo-950 via-[#181135] to-pink-950 border-2 border-pink-400/50 rounded-3xl p-5 sm:p-9 max-w-lg w-full text-center shadow-2xl relative"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full bg-gradient-to-tr from-amber-400 to-rose-500 flex items-center justify-center text-white shadow-2xl shadow-pink-500/50 mb-3 sm:mb-4 animate-bounce">
                <Award className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-100" />
              </div>

              <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-amber-300 bg-amber-400/15 px-3.5 py-1 rounded-full border border-amber-400/40">
                ★ CHIẾN THẮNG XUẤT SẮC ★
              </span>

              <h2
                className="font-serif font-black text-white mt-3 mb-1 uppercase tracking-tight whitespace-nowrap"
                style={{ fontSize: "clamp(1.35rem, 5.5vw, 2.25rem)" }}
              >
                MỞ KHÓA THÀNH CÔNG!
              </h2>

              <div className="my-4 p-4 sm:p-5 rounded-2xl bg-white/10 border border-white/20 shadow-inner">
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-pink-200 font-bold mb-1">
                  TỪ KHÓA HÀNG DỌC CHÍNH THỨC
                </p>
                <p
                  className="font-black font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-300 to-yellow-200 tracking-wider whitespace-nowrap"
                  style={{ fontSize: "clamp(1.4rem, 6vw, 2.5rem)" }}
                >
                  PHỤ NỮ VIỆT NAM
                </p>
              </div>

              <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed max-w-sm mx-auto mb-5 text-balance">
                Nhân dịp kỷ niệm Ngày Phụ nữ Việt Nam 20/10, BookClub CTUT trân trọng gửi ngàn đóa hoa và những lời chúc tốt đẹp nhất đến toàn thể quý Thầy Cô giáo nữ, quý chị và các bạn nữ sinh viên!
              </p>

              <div className="flex justify-center pt-1">
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setShowCelebration(false);
                  }}
                  className="py-3 px-8 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 hover:from-pink-400 hover:to-amber-400 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-pink-500/40 hover:shadow-pink-500/60 transition-all active:scale-95 whitespace-nowrap cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-yellow-200" />
                  <span>Xem bảng ô chữ hoàn chỉnh</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
