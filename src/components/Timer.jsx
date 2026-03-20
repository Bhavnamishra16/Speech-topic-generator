import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Timer({ setGlobalState }) {
  const [timeLeft, setTimeLeft] = useState(60); // 1 min timer
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      setGlobalState("thinking");
    } else if (timeLeft === 0) {
      setIsRunning(false);
      setGlobalState("dance");
    } else if (!isRunning && timeLeft > 0) {
      setGlobalState("idle");
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, setGlobalState]);

  const toggleTimer = () => {
    if (timeLeft === 0) {
      setTimeLeft(60);
      setIsRunning(true);
    } else {
      setIsRunning(!isRunning);
    }
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeString = `${minutes}:${seconds.toString().padStart(2, "0")}`;

  return (
    <div className="flex flex-col items-center justify-center my-8 relative">
      <h3 className="text-xl font-caveat mb-2 text-[var(--color-ink-black)]">Practice Timer</h3>
      
      {/* Stopwatch Doodle */}
      <motion.div
        className="relative w-32 h-32 doodle-card rounded-full flex items-center justify-center bg-white cursor-pointer select-none"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleTimer}
      >
        {/* Buttons on top of stopwatch */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-6 h-6 border-2 border-[var(--color-ink-black)] bg-gray-200" />
        <div className="absolute top-0 right-4 w-4 h-6 border-2 border-[var(--color-ink-black)] bg-gray-200 transform rotate-45" />

        {/* Dynamic jiggle effect for running timer */}
        <motion.div
          animate={isRunning ? { x: [-1, 1, -1], y: [1, -1, 1] } : {}}
          transition={{ repeat: Infinity, duration: 0.2 }}
          className="font-patrick text-4xl font-bold text-[var(--color-ink-black)]"
        >
          {timeString}
        </motion.div>
      </motion.div>
      
      <p className="mt-4 font-caveat text-lg w-48 text-center text-[var(--color-ink-blue)]">
        {isRunning ? "Talk about it!" : timeLeft === 0 ? "Time's up! Great job!" : "Click the clock to start"}
      </p>
    </div>
  );
}
