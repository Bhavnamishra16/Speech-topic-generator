import React, { useState } from "react";
import { motion } from "framer-motion";

export default function SlotMachine({ onSpin, isSpinning }) {
  const [pulled, setPulled] = useState(false);

  const handlePull = () => {
    if (isSpinning) return;
    setPulled(true);
    setTimeout(() => {
      setPulled(false);
      onSpin();
    }, 400);
  };

  return (
    <div className="relative flex flex-col items-center justify-center my-8">
      {/* Box */}
      <div className="doodle-card relative z-10 w-64 h-32 flex items-center justify-center bg-white">
        <h2 className="text-4xl font-caveat text-center text-[var(--color-ink-black)]">
          {isSpinning ? "Spinning..." : "Get Topic!"}
        </h2>
        
        {/* Shadow details */}
        <div className="absolute top-2 left-2 w-full h-full border-2 border-[var(--color-ink-black)] rounded-3xl opacity-10 pointer-events-none" />
      </div>

      {/* Lever mechanism */}
      <div className="absolute top-8 -right-8 z-0">
        {/* Base */}
        <div className="w-8 h-12 bg-gray-200 border-2 border-[var(--color-ink-black)] rounded-r-lg absolute left-0 top-0" />
        
        {/* Stick & Ball */}
        <motion.div
          className="absolute left-6 top-6 origin-bottom-left flex flex-col items-center cursor-pointer"
          animate={{ rotate: pulled ? 45 : -20, y: pulled ? 20 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 10, mass: 1 }}
          onClick={handlePull}
        >
          {/* Ball */}
          <div className="w-10 h-10 rounded-full bg-[var(--color-red-pen)] border-3 border-[var(--color-ink-black)] z-20 hover:scale-110 transition-transform shadow-[2px_2px_0_var(--color-ink-black)]" />
          {/* Stick */}
          <div className="w-2 h-20 bg-gray-300 border-x-2 border-[var(--color-ink-black)] -mt-2 z-10" />
        </motion.div>
      </div>

      {/* Doodle instruction */}
      <div className="absolute -bottom-8 -right-16 rotate-12 font-caveat text-xl text-[var(--color-ink-blue)]">
        &larr; Pull!
      </div>
    </div>
  );
}
