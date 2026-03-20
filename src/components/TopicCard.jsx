import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TopicCard({ topic }) {
  const [typedTitle, setTypedTitle] = useState("");

  useEffect(() => {
    if (!topic) {
      setTypedTitle("");
      return;
    }
    setTypedTitle("");
    const text = topic.title;
    let i = 0;
    const interval = setInterval(() => {
      setTypedTitle(text.substring(0, i + 1));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 50); // Typewriter speed

    return () => clearInterval(interval);
  }, [topic]);

  if (!topic) return null;

  return (
    <AnimatePresence>
      <motion.div
        key={topic.id}
        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
        animate={{ opacity: 1, scale: 1, rotate: 2 }}
        className="relative max-w-lg mx-auto mt-12 mb-8 p-6 pb-8 bg-[#ffffa5] shadow-[5px_5px_0_var(--color-ink-black)] doodle-border"
        style={{
          border: '2px solid var(--color-ink-black)',
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)',
          backgroundSize: '100% 2em',
          backgroundPosition: '0 1em'
        }}
      >
        <div className="absolute -top-6 -left-8 text-4xl transform -rotate-12">⭐</div>
        
        {/* Sticky note tape */}
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-24 h-6 bg-[rgba(255,255,255,0.6)] backdrop-blur-[2px] border-2 border-[var(--color-ink-black)] rotate-[-3deg] shadow-sm pointer-events-none" />
        
        <h2 className="text-3xl font-caveat font-bold mb-4 mt-4 leading-[2em] text-[var(--color-ink-black)]">
          {typedTitle}
          <span className="animate-pulse">_</span>
        </h2>

        <div className="mt-6 flex flex-col gap-2 font-patrick text-xl">
          <div className="flex gap-2 items-center text-[var(--color-ink-blue)]">
            <span className="font-bold border-b-2 border-dashed border-[var(--color-ink-blue)]">Angle:</span>
            <span>{topic.angle}</span>
          </div>
          
          <div className="flex gap-2 text-[var(--color-red-pen)] mt-2">
            <span className="font-bold underline-red">Example:</span>
            <span className="italic ml-2">"{topic.example}"</span>
          </div>
        </div>

        {/* Small doodle deco */}
        <svg fill="none" viewBox="0 0 100 100" className="absolute bottom-2 right-2 w-12 h-12 stroke-[var(--color-ink-black)] stroke-2" strokeLinecap="round">
          <path d="M 20 50 Q 50 10 80 50 Q 50 90 20 50" />
          <circle cx="50" cy="50" r="10" />
        </svg>
      </motion.div>
    </AnimatePresence>
  );
}
