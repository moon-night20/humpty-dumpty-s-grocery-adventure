import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { audio } from "../utils/audio";
import { Sparkles, Heart, Star, Smile, Sparkle } from "lucide-react";

interface HumptyMendingGameProps {
  onComplete: () => void;
}

interface Crack {
  id: number;
  top: string;
  left: string;
  mended: boolean;
  sticker: "heart" | "star" | "smile" | null;
  stickerColor: string;
}

export default function HumptyMendingGame({ onComplete }: HumptyMendingGameProps) {
  const [cracks, setCracks] = useState<Crack[]>([
    { id: 1, top: "35%", left: "30%", mended: false, sticker: null, stickerColor: "text-rose-400" },
    { id: 2, top: "55%", left: "65%", mended: false, sticker: null, stickerColor: "text-amber-400" },
    { id: 3, top: "45%", left: "45%", mended: false, sticker: null, stickerColor: "text-indigo-400" }
  ]);

  const [activeSticker, setActiveSticker] = useState<"heart" | "star" | "smile">("star");
  const [mendedCount, setMendedCount] = useState<number>(0);
  const [bubbleText, setBubbleText] = useState<string>("Tap a crack on Humpty to heal it with a bandage!");

  const handleMendCrack = (crackId: number) => {
    const crack = cracks.find(c => c.id === crackId);
    if (!crack || crack.mended) return;

    audio.playBounce();

    setCracks(prev =>
      prev.map(c => {
        if (c.id === crackId) {
          return { ...c, mended: true, sticker: activeSticker };
        }
        return c;
      })
    );

    const nextCount = mendedCount + 1;
    setMendedCount(nextCount);

    if (nextCount === 1) {
      setBubbleText("Oh! You placed a sticker! Humpty is starting to smile! Fill the other cracks!");
      // Switch active sticker automatically for variation
      setActiveSticker("heart");
    } else if (nextCount === 2) {
      setBubbleText("Almost there! Only one tiny crack left! Teamwork is magic!");
      setActiveSticker("smile");
    } else if (nextCount === 3) {
      audio.playSuccess();
      setBubbleText("HOORAY! We put Humpty Dumpty together again! Look how happy he is!");
      setTimeout(() => {
        onComplete();
      }, 3000);
    }
  };

  const getHumptyFace = () => {
    if (mendedCount === 0) return "🥺";
    if (mendedCount === 1) return "🙂";
    if (mendedCount === 2) return "😄";
    return "🥳";
  };

  return (
    <div className="bg-gradient-to-b from-purple-50 to-pink-50 rounded-3xl p-6 border-4 border-pink-300 shadow-xl max-w-xl mx-auto relative overflow-hidden text-center" id="mending-game-container">
      {/* Decorative sparkle background */}
      <div className="absolute top-4 left-4 text-pink-400 animate-spin">
        <Sparkle size={20} />
      </div>
      <div className="absolute top-10 right-10 text-pink-400 animate-bounce">
        <Sparkles size={24} />
      </div>

      <div className="mb-4">
        <h3 className="font-sans text-xl font-bold text-pink-800 tracking-tight flex items-center justify-center gap-2">
          🩹 Put Humpty Together Again! ❤️
        </h3>
        <p className="text-sm text-pink-700 font-medium">Use kind words and healing stickers to mend his shell!</p>
      </div>

      {/* Comic dialogue bubble */}
      <div className="bg-white rounded-2xl p-3 border-2 border-pink-200 text-pink-900 font-medium shadow-sm mb-6 min-h-[60px] flex items-center justify-center">
        <span className="text-sm md:text-base animate-pulse">{bubbleText}</span>
      </div>

      {/* Main Egg Area */}
      <div className="relative w-64 h-80 bg-white rounded-full border-4 border-amber-200 shadow-lg mx-auto flex items-center justify-center overflow-hidden mb-6 bg-gradient-to-br from-amber-50 to-amber-100/30">
        
        {/* Egg Face */}
        <div className="absolute top-1/4 text-center select-none">
          <motion.div 
            key={mendedCount}
            initial={{ scale: 0.5, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            className="text-7xl mb-2 filter drop-shadow"
          >
            {getHumptyFace()}
          </motion.div>
          <div className="text-amber-800/60 font-bold text-sm tracking-widest">HUMPTY</div>
        </div>

        {/* Cracks Overlay */}
        {cracks.map(crack => (
          <div
            key={crack.id}
            style={{ top: crack.top, left: crack.left }}
            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
          >
            <AnimatePresence mode="wait">
              {!crack.mended ? (
                <motion.button
                  whileHover={{ scale: 1.15 }}
                  onClick={() => handleMendCrack(crack.id)}
                  className="bg-amber-300/40 hover:bg-amber-400/60 text-amber-900 border-2 border-dashed border-amber-500 rounded-full px-2 py-1 text-xs font-bold shadow-md flex items-center gap-1 shrink-0 animate-bounce"
                  id={`crack-button-${crack.id}`}
                >
                  ⚡ Crack!
                </motion.button>
              ) : (
                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1.2, rotate: 10 }}
                  className={`${crack.stickerColor} p-1.5 bg-white border-2 border-pink-300 rounded-full shadow-lg flex items-center justify-center`}
                >
                  {crack.sticker === "star" && <Star size={24} className="fill-current text-yellow-400" />}
                  {crack.sticker === "heart" && <Heart size={24} className="fill-current text-rose-500" />}
                  {crack.sticker === "smile" && <Smile size={24} className="fill-current text-emerald-500" />}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}

        {/* Shiny shell texture effects */}
        <div className="absolute inset-0 border-r-8 border-b-8 border-amber-200/40 rounded-full pointer-events-none" />
      </div>

      {/* Bandage Selector */}
      <div className="bg-pink-100 rounded-2xl p-3 border border-pink-200 inline-flex items-center gap-4 shadow-sm">
        <span className="text-xs font-bold text-pink-700 uppercase tracking-wider">Active Bandage:</span>
        <div className="flex gap-2">
          {[
            { type: "star", icon: Star, color: "text-yellow-400" },
            { type: "heart", icon: Heart, color: "text-rose-500" },
            { type: "smile", icon: Smile, color: "text-emerald-500" }
          ].map(sticker => {
            const Icon = sticker.icon;
            const isSelected = activeSticker === sticker.type;
            return (
              <button
                key={sticker.type}
                onClick={() => {
                  setActiveSticker(sticker.type as any);
                  audio.playPop();
                }}
                className={`p-2 rounded-xl border-2 transition-all shadow-md flex items-center justify-center ${
                  isSelected ? "bg-white border-pink-400 scale-110" : "bg-pink-50 border-pink-200 hover:bg-pink-100"
                }`}
                id={`sticker-select-${sticker.type}`}
              >
                <Icon size={24} className={`fill-current ${sticker.color}`} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
