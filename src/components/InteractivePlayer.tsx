import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SCENES } from "../data/storyData";
import { Scene } from "../types";
import { audio } from "../utils/audio";
import AislesMiniGame from "./AislesMiniGame";
import HumptyMendingGame from "./HumptyMendingGame";
import { 
  Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, 
  HelpCircle, Sparkles, BookOpen, Music, Award, ShieldCheck, Gamepad2, Mic2
} from "lucide-react";

interface InteractivePlayerProps {
  onOpenQuiz: () => void;
}

export default function InteractivePlayer({ onOpenQuiz }: InteractivePlayerProps) {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMusicOn, setIsMusicOn] = useState<boolean>(false);
  const [isKaraokeActive, setIsKaraokeActive] = useState<boolean>(true);
  const [isReading, setIsReading] = useState<boolean>(false);
  const [mendedEgg, setMendedEgg] = useState<boolean>(false);
  
  // Track earned badges
  const [earnedBadges, setEarnedBadges] = useState<string[]>([]);
  const [showBadgeCelebration, setShowBadgeCelebration] = useState<string | null>(null);

  // Sub-game active states
  const [isAisleGameActive, setIsAisleGameActive] = useState<boolean>(false);
  const [isMendingGameActive, setIsMendingGameActive] = useState<boolean>(false);

  // Animated characters tap trigger states
  const [humptyTapCount, setHumptyTapCount] = useState<number>(0);
  const [lilyTapCount, setLilyTapCount] = useState<number>(0);

  const scene: Scene = SCENES[currentIdx];
  const autoPlayTimer = useRef<any>(null);

  // Auto-play advances the scenes when isPlaying is true
  useEffect(() => {
    if (isPlaying) {
      autoPlayTimer.current = setInterval(() => {
        handleNext();
      }, 14000); // 14 seconds per scene to allow speech and gameplay
    } else {
      if (autoPlayTimer.current) {
        clearInterval(autoPlayTimer.current);
      }
    }
    return () => {
      if (autoPlayTimer.current) {
        clearInterval(autoPlayTimer.current);
      }
    };
  }, [isPlaying, currentIdx]);

  // Handle background music toggle
  useEffect(() => {
    if (isMusicOn) {
      audio.startMusic();
    } else {
      audio.stopMusic();
    }
    return () => {
      audio.stopMusic();
    };
  }, [isMusicOn]);

  // Handle scene voice read-aloud on slide change
  useEffect(() => {
    // Stop any speech when changing scenes
    audio.stopSpeech();
    setIsReading(false);
    
    // Reset mini-games state for the new scene
    setIsAisleGameActive(false);
    setIsMendingGameActive(false);
  }, [currentIdx]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    audio.playPop();
  };

  const handleNext = () => {
    audio.stopSpeech();
    setIsReading(false);
    if (currentIdx + 1 < SCENES.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      // Loop back to start
      setCurrentIdx(0);
    }
  };

  const handlePrev = () => {
    audio.stopSpeech();
    setIsReading(false);
    if (currentIdx - 1 >= 0) {
      setCurrentIdx((prev) => prev - 1);
    } else {
      // Loop to end
      setCurrentIdx(SCENES.length - 1);
    }
  };

  const handleReadAloud = () => {
    if (isReading) {
      audio.stopSpeech();
      setIsReading(false);
    } else {
      setIsReading(true);
      // Read the lyrics first, then Lily's dialogue, then the safety tip!
      const speechText = `${scene.lyrics}. Lily says: ${scene.characterDialog}. Safety Tip: ${scene.safetyTip}`;
      audio.speak(
        speechText,
        () => setIsReading(true),
        () => setIsReading(false)
      );
    }
  };

  const handleEarnBadge = (badge: string) => {
    if (!earnedBadges.includes(badge)) {
      setEarnedBadges((prev) => [...prev, badge]);
      setShowBadgeCelebration(badge);
      audio.playSuccess();
      setTimeout(() => {
        setShowBadgeCelebration(null);
      }, 3500);
    }
  };

  // Custom action for each scene's quick tap interaction
  const handleInteractionTap = () => {
    audio.playBounce();
    
    // Unlock badges based on scene interaction
    if (scene.id === 1) {
      handleEarnBadge(scene.badge);
    } else if (scene.id === 2) {
      // Let Humpty hop high!
      setHumptyTapCount((c) => c + 1);
      handleEarnBadge(scene.badge);
    } else if (scene.id === 3) {
      // Guide Humpty
      handleEarnBadge(scene.badge);
    } else if (scene.id === 5) {
      // Wave at Mr. Bear
      handleEarnBadge(scene.badge);
    } else if (scene.id === 6) {
      // Soft safety cushion
      handleEarnBadge(scene.badge);
    } else if (scene.id === 8) {
      // Celebration notes
      setHumptyTapCount((c) => c + 1);
      setLilyTapCount((c) => c + 1);
      handleEarnBadge(scene.badge);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-2" id="interactive-player">
      
      {/* Upper Action/Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 bg-amber-50 rounded-2xl p-2.5 border border-amber-200">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-amber-800 tracking-tight flex items-center gap-1">
            🎬 Scene {scene.id}/8: <span className="font-medium text-base text-amber-900">{scene.title}</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Background Music button */}
          <button
            onClick={() => {
              setIsMusicOn(!isMusicOn);
              audio.playPop();
            }}
            className={`p-2 rounded-xl border transition-all flex items-center gap-1 text-xs font-bold ${
              isMusicOn 
                ? "bg-amber-400 border-amber-500 text-amber-950" 
                : "bg-white border-amber-200 text-amber-700 hover:bg-amber-100"
            }`}
            title="Toggle Background Music"
            id="music-toggle-btn"
          >
            {isMusicOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span>Music {isMusicOn ? "On" : "Off"}</span>
          </button>

          {/* Karaoke lyrics highlighter toggler */}
          <button
            onClick={() => {
              setIsKaraokeActive(!isKaraokeActive);
              audio.playPop();
            }}
            className={`p-2 rounded-xl border transition-all flex items-center gap-1 text-xs font-bold ${
              isKaraokeActive 
                ? "bg-pink-400 border-pink-500 text-white" 
                : "bg-white border-pink-100 text-pink-700 hover:bg-pink-50"
            }`}
            title="Toggle Karaoke Highlight"
            id="karaoke-toggle-btn"
          >
            <Mic2 size={16} />
            <span>Karaoke</span>
          </button>

          {/* Store Quiz */}
          <button
            onClick={() => {
              audio.playPop();
              onOpenQuiz();
            }}
            className="p-2 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white border border-emerald-600 rounded-xl transition-all flex items-center gap-1 text-xs font-bold shadow-sm"
            id="open-quiz-btn"
          >
            <ShieldCheck size={16} />
            <span>Store Quiz</span>
          </button>
        </div>
      </div>

      {/* Main Animated Video Screen Canvas (16:9 box) */}
      <div className="relative w-full aspect-video rounded-3xl overflow-hidden border-4 border-amber-400 shadow-2xl bg-sky-200" id="video-canvas-container">
        
        {/* Dynamic Image Layer */}
        <AnimatePresence mode="wait">
          <motion.img
            key={scene.id}
            src={scene.image}
            alt={scene.title}
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>

        {/* Ambient Color Gradients for 3D Video Atmosphere */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20 pointer-events-none" />

        {/* --- CUSTOM 3D ANIMATED OVERLAY CHARACTERS (SVG LAYER) --- */}
        <div className="absolute inset-0 pointer-events-none z-10">
          
          {/* Character 1: Cute Humpty Dumpty Egg character overlay */}
          <AnimatePresence>
            {(!isAisleGameActive && !isMendingGameActive) && (
              <motion.div
                key={`humpty-${scene.id}-${humptyTapCount}`}
                className="absolute pointer-events-auto cursor-pointer"
                style={{
                  bottom: scene.id === 6 ? "15%" : "25%",
                  left: scene.id === 1 ? "42%" : scene.id === 2 ? "35%" : scene.id === 6 ? "52%" : "60%"
                }}
                initial={
                  scene.id === 2 
                    ? { x: -100, y: -50, rotate: -360, scale: 0.8 } 
                    : { opacity: 0, scale: 0 }
                }
                animate={
                  scene.id === 2 
                    ? { x: [0, 50, 100, 150, 200], y: [0, -60, 0, -40, 0], rotate: 720, scale: 1.1 } 
                    : scene.id === 6 
                      ? { y: [0, 150], rotate: [0, 180, 360], scale: 1 } 
                      : { y: [0, -12, 0], scale: 1 }
                }
                transition={
                  scene.id === 2 
                    ? { duration: 6, repeat: Infinity, ease: "linear" } 
                    : scene.id === 6 
                      ? { duration: 1.5, repeat: Infinity, repeatType: "reverse" }
                      : { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }
                onClick={() => {
                  audio.playBounce();
                  setHumptyTapCount((c) => c + 1);
                }}
                id="svg-humpty-character"
              >
                {/* Humpty SVG Egg */}
                <svg width="70" height="90" viewBox="0 0 100 120" className="filter drop-shadow-md">
                  {/* Egg Body */}
                  <ellipse cx="50" cy="65" rx="35" ry="45" fill="#fef3c7" stroke="#fbbf24" strokeWidth="3" />
                  
                  {/* Eyes */}
                  <circle cx="38" cy="55" r="5" fill="#1e293b" />
                  <circle cx="62" cy="55" r="5" fill="#1e293b" />
                  <circle cx="40" cy="53" r="1.5" fill="white" />
                  <circle cx="64" cy="53" r="1.5" fill="white" />
                  
                  {/* Rosy Cheeks */}
                  <circle cx="30" cy="65" r="5" fill="#f43f5e" opacity="0.6" />
                  <circle cx="70" cy="65" r="5" fill="#f43f5e" opacity="0.6" />
                  
                  {/* Smiling/Concerned mouth */}
                  {scene.id === 6 ? (
                    <path d="M 40,75 Q 50,68 60,75" stroke="#1e293b" strokeWidth="3" fill="none" strokeLinecap="round" />
                  ) : (
                    <path d="M 42,70 Q 50,80 58,70" stroke="#1e293b" strokeWidth="3" fill="none" strokeLinecap="round" />
                  )}

                  {/* Red bow tie */}
                  <polygon points="35,82 50,88 35,94" fill="#ef4444" />
                  <polygon points="65,82 50,88 65,94" fill="#ef4444" />
                  <circle cx="50" cy="88" r="4" fill="#fef08a" />

                  {/* Tiny shoes */}
                  <rect x="33" y="105" width="12" height="6" rx="3" fill="#3b82f6" />
                  <rect x="55" y="105" width="12" height="6" rx="3" fill="#3b82f6" />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Character 2: Cheerful Little Girl "Lily" chasing after */}
          <AnimatePresence>
            {!isAisleGameActive && (
              <motion.div
                key={`lily-${scene.id}-${lilyTapCount}`}
                className="absolute pointer-events-auto cursor-pointer"
                style={{
                  bottom: "15%",
                  left: scene.id === 1 ? "15%" : scene.id === 3 ? "20%" : "30%"
                }}
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 1, -1, 0]
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                onClick={() => {
                  audio.playBounce();
                  setLilyTapCount((c) => c + 1);
                }}
                id="svg-lily-character"
              >
                {/* Lily SVG Girl */}
                <svg width="75" height="110" viewBox="0 0 100 140" className="filter drop-shadow-md">
                  {/* Pig tails */}
                  <circle cx="20" cy="40" r="14" fill="#78350f" />
                  <circle cx="80" cy="40" r="14" fill="#78350f" />
                  
                  {/* Face */}
                  <circle cx="50" cy="45" r="26" fill="#fed7aa" stroke="#fb923c" strokeWidth="2.5" />
                  
                  {/* Cute Hair Bangs */}
                  <path d="M 24,35 Q 50,22 76,35 Q 50,15 24,35" fill="#78350f" />

                  {/* Smiling Eyes */}
                  <ellipse cx="40" cy="42" rx="3.5" ry="4" fill="#1e293b" />
                  <ellipse cx="60" cy="42" rx="3.5" ry="4" fill="#1e293b" />
                  <circle cx="41" cy="40" r="1" fill="white" />
                  <circle cx="61" cy="40" r="1" fill="white" />

                  {/* Rosy blush */}
                  <circle cx="34" cy="52" r="4.5" fill="#f43f5e" opacity="0.5" />
                  <circle cx="66" cy="52" r="4.5" fill="#f43f5e" opacity="0.5" />

                  {/* Happy Smile */}
                  <path d="M 43,54 Q 50,64 57,54" stroke="#1e293b" strokeWidth="3" fill="none" strokeLinecap="round" />

                  {/* Pink Dress */}
                  <path d="M 32,71 L 20,115 L 80,115 L 68,71 Z" fill="#ec4899" stroke="#db2777" strokeWidth="2" />
                  
                  {/* Cute flowers on dress */}
                  <circle cx="50" cy="90" r="5" fill="#fef08a" />
                  <circle cx="44" cy="98" r="4" fill="#fef08a" />
                  <circle cx="56" cy="98" r="4" fill="#fef08a" />

                  {/* Hands */}
                  <circle cx="16" cy="85" r="6" fill="#fed7aa" />
                  <circle cx="84" cy="85" r="6" fill="#fed7aa" />

                  {/* Sneakers */}
                  <rect x="28" y="125" width="16" height="8" rx="4" fill="#10b981" />
                  <rect x="56" y="125" width="16" height="8" rx="4" fill="#10b981" />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Narrative Dialogue Popup Bubble inside Video */}
        <div className="absolute top-4 left-4 z-20 max-w-[260px] md:max-w-[340px]">
          <motion.div 
            key={scene.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white/95 text-amber-950 font-bold p-3.5 rounded-2xl border-2 border-amber-300 shadow-lg text-xs md:text-sm flex flex-col gap-1"
          >
            <div className="text-amber-600 uppercase tracking-widest text-[10px] font-black flex items-center gap-1">
              <BookOpen size={12} />
              <span>Lily Says</span>
            </div>
            <p className="leading-tight font-sans text-stone-800">"{scene.characterDialog}"</p>
          </motion.div>
        </div>

        {/* --- IN-VIDEO MINI-GAMES EMBEDS --- */}
        <AnimatePresence>
          {isAisleGameActive && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 flex items-center justify-center p-3 z-30"
            >
              <div className="w-full max-w-lg">
                <AislesMiniGame 
                  onComplete={() => {
                    setIsAisleGameActive(false);
                    handleEarnBadge(scene.badge);
                  }} 
                />
              </div>
            </motion.div>
          )}

          {isMendingGameActive && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 flex items-center justify-center p-3 z-30"
            >
              <div className="w-full max-w-lg">
                <HumptyMendingGame 
                  onComplete={() => {
                    setIsMendingGameActive(false);
                    setMendedEgg(true);
                    handleEarnBadge(scene.badge);
                  }} 
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Safety Tip Bottom Overlay Banner */}
        <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-end">
          <motion.div 
            key={scene.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-amber-400 text-amber-950 font-extrabold px-3.5 py-2.5 rounded-2xl text-xs md:text-sm shadow-md border-2 border-white flex items-center gap-2 max-w-[80%]"
          >
            <span className="text-lg">🛡️</span>
            <span className="leading-snug">Safety Tip: {scene.safetyTip}</span>
          </motion.div>

          {/* Interactive Tap Zone Trigger */}
          {(!isAisleGameActive && !isMendingGameActive) && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleInteractionTap}
              className="bg-pink-500 hover:bg-pink-600 active:bg-pink-700 text-white font-extrabold px-3 py-2.5 rounded-2xl text-xs flex items-center gap-1 shadow-lg border-2 border-white animate-pulse pointer-events-auto"
              id="tap-action-btn"
            >
              <Gamepad2 size={16} />
              <span>TAP!</span>
            </motion.button>
          )}
        </div>
      </div>

      {/* Primary Video Player Control Dock */}
      <div className="flex items-center justify-between gap-4 mt-3 bg-white rounded-2xl p-3 border border-amber-200 shadow-md">
        
        {/* Playback Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="p-3 bg-amber-100 hover:bg-amber-200 active:bg-amber-300 text-amber-800 rounded-xl transition-all"
            title="Previous Scene"
            id="control-prev-btn"
          >
            <SkipBack size={20} />
          </button>

          <button
            onClick={handlePlayPause}
            className="p-3.5 bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-amber-950 rounded-xl font-bold transition-all flex items-center gap-1 shadow-md"
            title={isPlaying ? "Pause Video" : "Play Video"}
            id="control-play-pause-btn"
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            <span className="text-xs md:text-sm uppercase tracking-wider">{isPlaying ? "Pause" : "Play"}</span>
          </button>

          <button
            onClick={handleNext}
            className="p-3 bg-amber-100 hover:bg-amber-200 active:bg-amber-300 text-amber-800 rounded-xl transition-all"
            title="Next Scene"
            id="control-next-btn"
          >
            <SkipForward size={20} />
          </button>
        </div>

        {/* Middle Status Alert / Helper Button */}
        <div className="hidden md:flex items-center gap-2 text-stone-600 text-xs font-bold bg-stone-50 px-3 py-2 rounded-xl border border-stone-200/60">
          <span>💡 Press <b>TAP!</b> or characters on screen to play!</span>
        </div>

        {/* Speech / Educational Action Trigger */}
        <div className="flex items-center gap-2">
          {/* Mini-game Launcher based on scene */}
          {scene.id === 4 && (
            <button
              onClick={() => {
                audio.playPop();
                setIsAisleGameActive(true);
              }}
              className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold rounded-xl text-xs md:text-sm shadow flex items-center gap-1.5 border border-emerald-600 animate-bounce"
              id="start-aisle-game-btn"
            >
              <Gamepad2 size={16} />
              <span>Play Fruit Game!</span>
            </button>
          )}

          {scene.id === 7 && (
            <button
              onClick={() => {
                audio.playPop();
                setIsMendingGameActive(true);
              }}
              className="px-3.5 py-2 bg-pink-500 hover:bg-pink-600 text-white font-extrabold rounded-xl text-xs md:text-sm shadow flex items-center gap-1.5 border border-pink-600 animate-bounce"
              id="start-mending-game-btn"
            >
              <Gamepad2 size={16} />
              <span>Mend Humpty!</span>
            </button>
          )}

          <button
            onClick={handleReadAloud}
            className={`px-3.5 py-2.5 rounded-xl border font-bold text-xs md:text-sm transition-all flex items-center gap-1 ${
              isReading 
                ? "bg-amber-500 border-amber-600 text-white animate-pulse" 
                : "bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100"
            }`}
            id="read-aloud-btn"
          >
            <Volume2 size={18} />
            <span>{isReading ? "Speaking..." : "Read Aloud 🔊"}</span>
          </button>
        </div>
      </div>

      {/* Progress timeline dots */}
      <div className="flex items-center justify-center gap-1.5 mt-3">
        {SCENES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              audio.playPop();
              setCurrentIdx(idx);
            }}
            className={`h-3.5 rounded-full transition-all border ${
              idx === currentIdx 
                ? "w-8 bg-amber-500 border-amber-600" 
                : "w-3.5 bg-amber-100 border-amber-200 hover:bg-amber-200"
            }`}
            title={`Go to scene ${idx + 1}`}
            id={`scene-dot-${idx}`}
          />
        ))}
      </div>

      {/* --- KARAOKE LYRICS BOARD --- */}
      <div className="mt-4 bg-gradient-to-b from-pink-50 to-amber-50/40 rounded-3xl p-5 border-4 border-pink-200 shadow-lg relative overflow-hidden" id="lyrics-karaoke-board">
        <div className="absolute top-2 left-3 bg-pink-400 text-white text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full flex items-center gap-1">
          <Music size={10} />
          <span>SING ALONG LYRICS</span>
        </div>

        <div className="text-center pt-3">
          <AnimatePresence mode="wait">
            <motion.p
              key={scene.id}
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              className="font-sans text-base md:text-xl font-black text-pink-900 leading-relaxed tracking-tight filter drop-shadow-sm select-none"
            >
              {isKaraokeActive ? (
                // Turn lyrics into highlighted blocks
                <span>
                  {scene.lyrics.split(" ").map((word, wIdx) => (
                    <motion.span
                      key={wIdx}
                      className="inline-block mx-1 py-0.5 px-1 rounded-md"
                      animate={{
                        backgroundColor: isReading ? ["transparent", "#fef08a", "transparent"] : "transparent",
                        scale: isReading ? [1, 1.05, 1] : 1
                      }}
                      transition={{
                        delay: wIdx * 0.45,
                        duration: 1.2,
                        repeat: Infinity,
                        repeatDelay: 4
                      }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
              ) : (
                scene.lyrics
              )}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* --- BADGES CABINET & COLLECTIBLES --- */}
      <div className="mt-4 bg-white rounded-3xl p-4 border border-amber-200 shadow-md">
        <h4 className="font-sans text-sm font-extrabold text-amber-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
          <Award size={18} />
          <span>Lily's Safety Adventure Badges ({earnedBadges.length} / 8)</span>
        </h4>

        {earnedBadges.length === 0 ? (
          <p className="text-xs text-stone-500 italic font-medium bg-stone-50 p-2.5 rounded-xl border border-dashed border-stone-200 text-center">
            No badges collected yet! Walk safely, play the games, and tap the screen to earn badges! 🌟
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {SCENES.map((s) => {
              const isEarned = earnedBadges.includes(s.badge);
              return (
                <div
                  key={s.id}
                  className={`flex items-center gap-2 p-2 rounded-xl border transition-all text-xs font-bold ${
                    isEarned 
                      ? "bg-amber-100/60 border-amber-300 text-amber-900" 
                      : "bg-gray-50 border-gray-100 text-gray-300"
                  }`}
                  id={`badge-card-${s.id}`}
                >
                  <span className="text-xl filter drop-shadow-sm select-none">{isEarned ? "🏅" : "🔒"}</span>
                  <div className="truncate">
                    <p className="font-black truncate">{s.badge.split(" ")[1]} Badge</p>
                    <p className="text-[10px] font-medium text-amber-700 truncate">Scene {s.id}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Badge Achievement overlay notification */}
      <AnimatePresence>
        {showBadgeCelebration && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.5, opacity: 0, y: -100 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-amber-100 border-4 border-amber-400 p-6 rounded-3xl shadow-2xl text-center max-w-sm space-y-3 pointer-events-auto">
              <span className="text-6xl block filter drop-shadow animate-bounce">🏆</span>
              <span className="font-mono text-xs text-amber-700 tracking-widest font-black block">BADGE UNLOCKED!</span>
              <h3 className="font-sans text-2xl font-black text-amber-950 leading-tight">
                {showBadgeCelebration}
              </h3>
              <p className="text-xs text-amber-900 font-semibold italic">
                Lily is super proud of you! Keep making safe choices!
              </p>
              <div className="text-lg">🌟🎉✨🍭🍬✨🎉🌟</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
