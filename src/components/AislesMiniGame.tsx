import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HEALTHY_FRUITS } from "../data/storyData";
import { FruitItem } from "../types";
import { audio } from "../utils/audio";
import { ShoppingBasket, Sparkles, Check, AlertCircle } from "lucide-react";

interface AislesMiniGameProps {
  onComplete: () => void;
}

export default function AislesMiniGame({ onComplete }: AislesMiniGameProps) {
  const [basket, setBasket] = useState<FruitItem[]>([]);
  const [items, setItems] = useState<FruitItem[]>(HEALTHY_FRUITS);
  const [bubbleText, setBubbleText] = useState<string>("Tap 3 healthy foods for the shopping cart!");
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const handleCollectItem = (item: FruitItem) => {
    if (isSuccess) return;

    if (item.isHealthy) {
      audio.playBounce();
      setBasket((prev) => {
        const next = [...prev, item];
        if (next.length >= 3) {
          setIsSuccess(true);
          audio.playSuccess();
          setBubbleText("Yummy! 3 healthy foods collected! The path is safe and clear!");
          setTimeout(() => {
            onComplete();
          }, 2500);
        } else {
          setBubbleText(`Mmm, a sweet ${item.name}! Good choice! Grab ${3 - next.length} more!`);
        }
        return next;
      });
    } else {
      audio.playCrack();
      setBubbleText("Sweet candy and soda are fun sometimes, but healthy fruits give us superpowers! Try an apple or banana!");
    }
  };

  return (
    <div className="bg-gradient-to-b from-sky-50 to-amber-50 rounded-3xl p-6 border-4 border-amber-300 shadow-xl max-w-xl mx-auto relative overflow-hidden" id="aisle-game-container">
      {/* Sparkly bits */}
      <div className="absolute top-2 right-4 text-amber-400 animate-pulse">
        <Sparkles size={24} />
      </div>

      <div className="text-center mb-4">
        <h3 className="font-sans text-xl font-bold text-amber-800 tracking-tight flex items-center justify-center gap-2">
          🍎 Fruit & Veggie Sort Game 🥦
        </h3>
        <p className="text-sm text-amber-700 font-medium">Help Lily pack healthy shopping cart snacks!</p>
      </div>

      {/* Narrative Bubble */}
      <div className="bg-white rounded-2xl p-3 border-2 border-amber-200 text-amber-900 text-center font-medium shadow-sm mb-6 flex items-center justify-center gap-2 min-h-[60px]">
        {isSuccess ? <Check className="text-emerald-500 shrink-0" /> : <AlertCircle className="text-amber-500 shrink-0 animate-bounce" />}
        <span className="text-sm md:text-base">{bubbleText}</span>
      </div>

      {/* Interactive shelf of items */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {items.map((item) => {
          const countInBasket = basket.filter((b) => b.id === item.id).length;
          return (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCollectItem(item)}
              className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all shadow-md focus:outline-none relative ${item.color}`}
              id={`food-item-${item.id}`}
            >
              <span className="text-4xl md:text-5xl mb-1 filter drop-shadow-sm select-none">{item.emoji}</span>
              <span className="text-xs md:text-sm font-bold tracking-tight">{item.name}</span>
              
              {countInBasket > 0 && (
                <div className="absolute -top-1 -right-1 bg-emerald-500 text-white font-bold rounded-full w-5 h-5 flex items-center justify-center text-xs shadow">
                  x{countInBasket}
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Cart Display */}
      <div className="bg-amber-100 rounded-2xl p-4 border-2 border-amber-300 relative">
        <div className="flex items-center gap-2 mb-2 text-amber-800 font-bold">
          <ShoppingBasket size={20} className="animate-bounce" />
          <span>Our Cart ({basket.length} / 3)</span>
        </div>

        <div className="flex items-center gap-3 bg-white border border-amber-200 rounded-xl p-3 min-h-[60px] overflow-x-auto">
          {basket.length === 0 ? (
            <span className="text-xs text-amber-500 italic font-medium">Cart is empty. Tap foods above to add!</span>
          ) : (
            <AnimatePresence>
              {basket.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                  className="text-3xl p-1 bg-amber-50 rounded-lg border border-amber-200 select-none shadow-sm"
                >
                  {item.emoji}
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* Super fun animated bar */}
        <div className="w-full bg-amber-200 h-3 rounded-full mt-3 overflow-hidden border border-amber-300">
          <motion.div
            className="bg-emerald-400 h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(basket.length / 3) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>
    </div>
  );
}
