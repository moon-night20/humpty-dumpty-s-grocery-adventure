import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import InteractivePlayer from "./components/InteractivePlayer";
import SafetyQuiz from "./components/SafetyQuiz";
import { audio } from "./utils/audio";
import { 
  ShieldCheck, HelpCircle, Flame, Sparkles, BookOpen, Music, Play, ArrowRight, ShieldAlert, HeartHandshake
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"adventure" | "quiz">("adventure");
  const [hasStarted, setHasStarted] = useState<boolean>(false);

  const handleStartAdventure = () => {
    setHasStarted(true);
    audio.playSuccess();
    // Prompt background music automatically if unlocked
    audio.startMusic();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-amber-50 to-pink-100 flex flex-col relative font-sans text-stone-800" id="app-root-container">
      
      {/* Preschool Fluffy Clouds & Sparkles Background elements */}
      <div className="absolute top-8 left-12 w-24 h-8 bg-white/60 rounded-full blur-sm animate-pulse pointer-events-none" />
      <div className="absolute top-20 right-16 w-32 h-10 bg-white/70 rounded-full blur-sm pointer-events-none" />
      <div className="absolute bottom-20 left-6 w-28 h-8 bg-white/50 rounded-full blur-sm pointer-events-none" />

      {/* Primary Rounded Header */}
      <header className="bg-white/95 border-b-4 border-amber-300 py-4 px-6 sticky top-0 z-40 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo / Title */}
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="text-4xl filter drop-shadow select-none cursor-pointer"
              onClick={() => audio.playBounce()}
            >
              🥚
            </motion.div>
            <div>
              <h1 className="font-sans text-xl md:text-2xl font-black text-amber-900 tracking-tight leading-none">
                Humpty Dumpty's
              </h1>
              <span className="font-sans text-xs md:text-sm font-bold uppercase tracking-wider text-amber-600 block">
                Grocery store Adventure 🛒
              </span>
            </div>
          </div>

          {/* Quick Stats / Achievements indicators */}
          <div className="flex items-center gap-2">
            <div className="bg-amber-100 border border-amber-200 rounded-full px-3 py-1 text-xs font-black text-amber-950 flex items-center gap-1.5 shadow-sm">
              <span className="animate-pulse text-amber-500">🌟</span>
              <span>Ages 2-5</span>
            </div>
            
            {hasStarted && (
              <button
                onClick={() => {
                  audio.playPop();
                  setActiveTab(activeTab === "adventure" ? "quiz" : "adventure");
                }}
                className={`py-1.5 px-3 rounded-full text-xs font-bold border transition-all ${
                  activeTab === "quiz"
                    ? "bg-emerald-500 border-emerald-600 text-white shadow-sm"
                    : "bg-white border-amber-200 text-amber-800 hover:bg-amber-50"
                }`}
                id="header-quiz-switch"
              >
                {activeTab === "quiz" ? "📖 Read Story" : "🛡️ Take Quiz"}
              </button>
            )}
          </div>

        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center p-3 relative z-10">
        <AnimatePresence mode="wait">
          {!hasStarted ? (
            
            // --- SPLASH / LAUNCHER CAROUSEL START SCREEN ---
            <motion.div
              key="splash-screen"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 md:p-8 border-4 border-amber-400 shadow-2xl max-w-xl text-center space-y-6 relative overflow-hidden"
              id="splash-container"
            >
              {/* Colorful sparkles */}
              <div className="absolute top-4 right-6 text-yellow-400 animate-spin text-2xl select-none">✨</div>
              <div className="absolute bottom-6 left-6 text-pink-400 animate-bounce text-xl select-none">🌸</div>

              <div className="space-y-2">
                <div className="inline-block bg-amber-100 border-2 border-amber-200 px-4 py-1 rounded-full text-xs font-black text-amber-800 tracking-wider uppercase">
                  🎬 Animated Musical Story & Games
                </div>
                <h2 className="font-sans text-3xl md:text-4xl font-black text-amber-950 leading-tight tracking-tight">
                  Can Lily Help <span className="text-pink-500">Humpty Dumpty</span>?
                </h2>
                <p className="text-sm md:text-base text-stone-600 font-medium leading-relaxed max-w-md mx-auto">
                  A beautiful 3D-styled musical adventure! Join Lily in the colorful grocery store as she chases a rolling egg toy, learns walking-safety, and mends cracks with helpful friends.
                </p>
              </div>

              {/* Character Teaser Row */}
              <div className="flex items-center justify-center gap-6 py-2 bg-gradient-to-r from-sky-50 via-amber-50 to-pink-50 rounded-2xl border border-stone-100">
                <div className="text-center">
                  <span className="text-4xl block filter drop-shadow animate-bounce">👧</span>
                  <span className="text-[10px] font-black text-stone-500">Lily</span>
                </div>
                <div className="text-center">
                  <span className="text-4xl block filter drop-shadow animate-pulse">🥚</span>
                  <span className="text-[10px] font-black text-stone-500">Humpty</span>
                </div>
                <div className="text-center">
                  <span className="text-4xl block filter drop-shadow">🐻</span>
                  <span className="text-[10px] font-black text-stone-500">Mr. Bear</span>
                </div>
              </div>

              {/* What kids learn badge block */}
              <div className="grid grid-cols-3 gap-2.5 max-w-sm mx-auto">
                <div className="bg-sky-50 border border-sky-100 p-2 rounded-xl text-center">
                  <span className="text-lg block mb-0.5">👟</span>
                  <span className="text-[9px] font-extrabold text-sky-800 uppercase block leading-none">Safe Feet</span>
                </div>
                <div className="bg-pink-50 border border-pink-100 p-2 rounded-xl text-center">
                  <span className="text-lg block mb-0.5">🍎</span>
                  <span className="text-[9px] font-extrabold text-pink-800 uppercase block leading-none">Healthy Diet</span>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 p-2 rounded-xl text-center">
                  <span className="text-lg block mb-0.5">🤝</span>
                  <span className="text-[9px] font-extrabold text-emerald-800 uppercase block leading-none">Teamwork</span>
                </div>
              </div>

              {/* Action play button */}
              <button
                onClick={handleStartAdventure}
                className="w-full max-w-xs bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-amber-950 font-black py-4 px-6 rounded-2xl text-lg shadow-lg hover:shadow-xl transition-all border-b-4 border-amber-600 flex items-center justify-center gap-2"
                id="splash-play-btn"
              >
                <Play className="fill-current text-amber-950" size={20} />
                <span>START ADVENTURE</span>
                <ArrowRight size={20} />
              </button>

              <p className="text-[10px] text-stone-400 font-bold tracking-wide">
                🔇 SOUND WARNING: TURN UP VOLUME FOR CHEERFUL TUNES AND TALKING CHARACTERS
              </p>
            </motion.div>
          ) : (
            
            // --- MAIN ADVENTURE PLATFORM STAGE ---
            <motion.div
              key="main-game"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <AnimatePresence mode="wait">
                {activeTab === "adventure" ? (
                  <motion.div
                    key="tab-story"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                  >
                    <InteractivePlayer onOpenQuiz={() => setActiveTab("quiz")} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="tab-quiz"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="py-4"
                  >
                    <SafetyQuiz onClose={() => setActiveTab("adventure")} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Decorative safety footer reminding children about shopping rules */}
      <footer className="bg-stone-50 border-t-2 border-stone-200 py-3.5 px-4 text-center text-xs text-stone-500 font-bold tracking-tight">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="flex items-center justify-center gap-1.5 text-stone-600">
            <HeartHandshake className="text-pink-500 animate-pulse shrink-0" size={16} />
            <span>Preschool Learning Zone: Always hold a grown-up's hand while shopping!</span>
          </p>
          <div className="flex gap-4 text-stone-400 font-medium">
            <span>Vibrant 3D-Style Animations</span>
            <span>•</span>
            <span>Interactive Safety Badges</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
