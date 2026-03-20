import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const frameworks = [
  {
    id: "star",
    name: "STAR Method",
    points: [
      { icon: "⭐", text: "Situation: Set the scene." },
      { icon: "🎯", text: "Task: Describe your responsibility." },
      { icon: "⚡", text: "Action: What steps did you take?" },
      { icon: "📈", text: "Result: Share the outcomes." }
    ]
  },
  {
    id: "prep",
    name: "PREP Method",
    points: [
      { icon: "📌", text: "Point: State your main point clearly." },
      { icon: "🤔", text: "Reason: Tell them why it's important." },
      { icon: "💡", text: "Example: Give a specific example." },
      { icon: "🔄", text: "Point: Restate it to lock it in." }
    ]
  },
  {
    id: "ppf",
    name: "Past, Present, Future",
    points: [
      { icon: "rewind", text: "Past: How things used to be." },
      { icon: "play", text: "Present: Where we are right now." },
      { icon: "fast-forward", text: "Future: Where we are heading." }
    ]
  }
];

function FrameworkCard({ fw }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-4">
      <motion.div
        className="doodle-card p-4 cursor-pointer bg-amber-50 relative overflow-hidden flex justify-between items-center"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="font-caveat text-2xl font-bold text-[var(--color-ink-black)]">
          {fw.name}
        </span>
        <span className="text-[var(--color-ink-blue)] font-bold font-patrick text-xl">
          {isOpen ? "fold \u2191" : "unfold \u2193"}
        </span>
        
        {/* Fold crease */}
        <div className="absolute top-1/2 left-0 w-full h-[2px] border-b-[2px] border-dashed border-gray-400 opacity-30 pointer-events-none" />
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-[#fffdf5] border-x-[2px] border-b-[2px] border-dashed border-[var(--color-ink-black)] rounded-b-xl mx-2 shadow-inner"
          >
            <div className="p-4 flex flex-col gap-3 font-patrick text-xl">
              {fw.points.map((pt, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full border-2 border-[var(--color-ink-black)] bg-white flex items-center justify-center shrink-0">
                    {pt.icon === "rewind" ? "⏪" : pt.icon === "play" ? "▶️" : pt.icon === "fast-forward" ? "⏩" : pt.icon}
                  </span>
                  <span className="text-[var(--color-ink-black)]">{pt.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Frameworks() {
  return (
    <div className="w-full max-w-2xl mx-auto my-12 relative">
      <h3 className="text-3xl font-caveat text-center mb-6 highlighter inline-block px-4 ml-[50%] -translate-x-[50%] border-2 border-[var(--color-ink-black)] rounded-xl w-auto rotate-[-2deg]">
        Speaking Frameworks
      </h3>
      
      {frameworks.map((fw) => (
        <FrameworkCard key={fw.id} fw={fw} />
      ))}
      
      {/* Decorative arrow */}
      <svg className="absolute -left-12 top-4 w-12 h-20 text-[var(--color-red-pen)] fill-none stroke-current stroke-[3px]" viewBox="0 0 50 100">
        <path d="M 40 20 Q 10 50 30 80 Q 20 70 30 80 Q 40 70 30 80" />
      </svg>
    </div>
  );
}
