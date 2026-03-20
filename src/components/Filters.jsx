import React from "react";
import classNames from "classnames";
import { categories, difficulties } from "../data/topics";

export default function Filters({ selectedCategory, setSelectedCategory, selectedDifficulties, setSelectedDifficulties }) {
  const handleToggleDifficulty = (diff) => {
    if (selectedDifficulties.includes(diff)) {
      setSelectedDifficulties(selectedDifficulties.filter((d) => d !== diff));
    } else {
      setSelectedDifficulties([...selectedDifficulties, diff]);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-8">
      {/* Categories Tabs */}
      <div className="flex flex-wrap border-b-2 border-[var(--color-ink-black)] pl-4">
        {categories.map((cat) => (
          <div
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={classNames(
              "sticky-tab transition-opacity",
              selectedCategory === cat ? "active shadow-sm" : "opacity-70 hover:opacity-100"
            )}
          >
            {cat}
          </div>
        ))}
      </div>

      {/* Difficulty Chips container */}
      <div className="pt-6 pb-2 px-4 bg-white/50 border-x-2 border-b-2 border-dashed border-[var(--color-ink-black)] rounded-b-xl flex flex-wrap gap-4 items-center">
        <span className="font-caveat text-xl text-[var(--color-ink-black)] mr-2 flex items-center pr-2 border-r-2 border-[var(--color-ink-black)]">
          Difficulty:
        </span>
        
        {difficulties.map((diff) => {
          const isSelected = selectedDifficulties.includes(diff);
          let colorClass = "bg-[var(--color-green-pen)]";
          if (diff === "Medium") colorClass = "bg-[var(--color-highlighter-yellow)]";
          if (diff === "Hard") colorClass = "bg-[var(--color-red-pen)]";
          
          return (
            <div
              key={diff}
              onClick={() => handleToggleDifficulty(diff)}
              className={classNames(
                "chip wobble-hover select-none",
                isSelected ? "selected" : "bg-white"
              )}
            >
              <span className={`w-3 h-3 rounded-full border border-[var(--color-ink-black)] dot ${colorClass}`} />
              {diff}
            </div>
          );
        })}
      </div>
    </div>
  );
}
