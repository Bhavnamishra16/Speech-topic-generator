import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function DoodleCharacter({ state = "idle", isMain = false }) {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  // Return to normal after click animation
  useEffect(() => {
    if (clicked) {
      const timer = setTimeout(() => setClicked(false), 800);
      return () => clearTimeout(timer);
    }
  }, [clicked]);

  // Determine current emotion/face
  let emotion = "idle";
  if (clicked) emotion = "dance";
  else if (hovered) emotion = "surprised";
  else if (state !== "idle") emotion = state; // thinking, excited, nervous, chill

  // Animations based on state
  const getBodyAnimation = () => {
    switch (emotion) {
      case "thinking":
        return { y: [0, -5, 0], rotate: [0, 2, -2, 0], transition: { repeat: Infinity, duration: 2 } };
      case "excited":
        return { y: [0, -20, 0], transition: { repeat: Infinity, duration: 0.5 } };
      case "nervous":
        return { x: [-2, 2, -2], transition: { repeat: Infinity, duration: 0.1 } };
      case "chill":
        return { y: [0, 2, 0], transition: { repeat: Infinity, duration: 3 } };
      case "dance":
        return { rotate: [0, 15, -15, 0], y: [0, -10, 0], transition: { duration: 0.4, repeat: 2 } };
      case "idle":
      default:
        return { y: [0, -3, 0], transition: { repeat: Infinity, duration: 1.5, ease: "easeInOut" } };
    }
  };

  const drawBorder = {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1, ease: "easeInOut" }
  };

  return (
    <div
      className="relative cursor-pointer select-none inline-block w-24 h-24"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setClicked(true)}
    >
      {/* Thoughts / Props */}
      <AnimatePresence>
        {emotion === "thinking" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute -top-10 -right-4 text-3xl"
          >
            🤔💭
          </motion.div>
        )}
        {emotion === "excited" && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1.5 }}
            exit={{ opacity: 0 }}
            className="absolute -top-8 -right-2 text-2xl"
          >
            ✨🎉
          </motion.div>
        )}
        {emotion === "nervous" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -top-6 -right-2 text-2xl"
          >
            💧
          </motion.div>
        )}
      </AnimatePresence>

      <motion.svg
        viewBox="0 0 100 100"
        className="w-full h-full overflow-visible"
        animate={getBodyAnimation()}
      >
        {/* Body Blob */}
        <motion.path
          d="M30 80 C 10 70, 10 30, 30 20 C 50 10, 70 10, 80 20 C 90 30, 95 60, 80 80 C 65 95, 45 90, 30 80 Z"
          fill="white"
          stroke="var(--color-ink-black)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={drawBorder}
        />

        {/* Arms */}
        {emotion === "excited" || emotion === "dance" ? (
          <>
            <path d="M 20 50 Q 0 20 10 10" stroke="var(--color-ink-black)" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 85 50 Q 100 20 95 10" stroke="var(--color-ink-black)" strokeWidth="3" fill="none" strokeLinecap="round" />
          </>
        ) : emotion === "thinking" ? (
          <>
            <path d="M 20 50 Q 10 60 20 70" stroke="var(--color-ink-black)" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 85 50 Q 70 30 50 45" stroke="var(--color-ink-black)" strokeWidth="3" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M 20 50 Q 10 60 20 70" stroke="var(--color-ink-black)" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 85 50 Q 95 60 85 70" stroke="var(--color-ink-black)" strokeWidth="3" fill="none" strokeLinecap="round" />
          </>
        )}

        {/* Eyes */}
        {(emotion === "surprised" || emotion === "excited") ? (
          <>
            <circle cx="40" cy="40" r="5" fill="var(--color-ink-black)" />
            <circle cx="65" cy="40" r="5" fill="var(--color-ink-black)" />
            {/* Raised Eyebrows */}
            <path d="M 33 28 Q 40 25 45 28" stroke="var(--color-ink-black)" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M 60 28 Q 65 25 72 28" stroke="var(--color-ink-black)" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        ) : emotion === "chill" ? (
          <>
            <path d="M 35 40 L 45 40" stroke="var(--color-ink-black)" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 60 40 L 70 40" stroke="var(--color-ink-black)" strokeWidth="3" fill="none" strokeLinecap="round" />
            {/* Sunglasses frame */}
            <path d="M 30 40 L 75 40" stroke="var(--color-ink-black)" strokeWidth="2" fill="none" />
          </>
        ) : emotion === "nervous" ? (
          <>
            <circle cx="40" cy="40" r="3" fill="var(--color-ink-black)" />
            <circle cx="65" cy="40" r="3" fill="var(--color-ink-black)" />
            <path d="M 35 30 L 45 35" stroke="var(--color-ink-black)" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M 60 35 L 70 30" stroke="var(--color-ink-black)" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="40" cy="40" r="3" fill="var(--color-ink-black)" />
            <circle cx="65" cy="40" r="3" fill="var(--color-ink-black)" />
          </>
        )}

        {/* Mouth */}
        {emotion === "surprised" ? (
          <circle cx="52" cy="55" r="5" stroke="var(--color-ink-black)" strokeWidth="2" fill="none" />
        ) : emotion === "excited" || emotion === "dance" ? (
          <path d="M 40 55 Q 52 70 65 55 Z" fill="var(--color-ink-black)" />
        ) : emotion === "nervous" ? (
          <path d="M 45 60 Q 52 55 60 60" stroke="var(--color-ink-black)" strokeWidth="2" fill="none" strokeLinecap="round" />
        ) : emotion === "thinking" ? (
          <path d="M 45 55 L 55 55" stroke="var(--color-ink-black)" strokeWidth="2" fill="none" strokeLinecap="round" />
        ) : emotion === "chill" ? (
          <path d="M 45 55 Q 52 60 60 55" stroke="var(--color-ink-black)" strokeWidth="2" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M 45 55 Q 52 60 60 55" stroke="var(--color-ink-black)" strokeWidth="2" fill="none" strokeLinecap="round" />
        )}
      </motion.svg>
    </div>
  );
}
