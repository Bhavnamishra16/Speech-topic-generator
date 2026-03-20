import React, { useState } from "react";
import FilterBoard from "./components/Filters";
import SlotMachine from "./components/SlotMachine";
import TopicCard from "./components/TopicCard";
import Frameworks from "./components/Frameworks";
import Timer from "./components/Timer";
import DoodleCharacter from "./components/DoodleCharacter";
import { topics } from "./data/topics";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulties, setSelectedDifficulties] = useState(["Easy", "Medium", "Hard"]);
  const [currentTopic, setCurrentTopic] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [charState, setCharState] = useState("idle");
  const [timerState, setTimerState] = useState("idle");

  const generateTopic = () => {
    setIsSpinning(true);
    setCharState("thinking");
    setCurrentTopic(null);

    setTimeout(() => {
      // Filter logic
      const filtered = topics.filter((t) => {
        const catMatch = selectedCategory === "All" || t.category === selectedCategory;
        const diffMatch = selectedDifficulties.length === 0 || selectedDifficulties.includes(t.difficulty);
        return catMatch && diffMatch;
      });

      const nextTopic = filtered.length > 0 
        ? filtered[Math.floor(Math.random() * filtered.length)]
        : { 
            id: 999, 
            title: "No topic matches!", 
            category: "N/A", 
            difficulty: "Easy", 
            angle: "Try changing filters", 
            example: "Select more categories/difficulties to get topics." 
          };

      setCurrentTopic(nextTopic);
      setIsSpinning(false);
      
      // Determine reaction
      if (nextTopic.difficulty === "Hard") setCharState("nervous");
      else if (nextTopic.difficulty === "Easy") setCharState("chill");
      else setCharState("excited");

    }, 1500); // 1.5s spin time
  };

  return (
    <div className="min-h-screen py-10 px-4 max-w-5xl mx-auto flex flex-col items-center">
      
      {/* Header title */}
      <div className="relative mb-8 text-center doodle-border p-6 bg-[#fcf9f2] w-full max-w-3xl transform rotate-1 shadow-lg border-x-4">
        <h1 className="text-5xl font-caveat font-extrabold text-[var(--color-ink-black)]">
          Talk <span className="underline-red text-[var(--color-ink-blue)]">About</span> It!
        </h1>
        <p className="font-patrick text-xl mt-4 text-[var(--color-ink-black)]">
          The ultimate speech topic generator for practice and fun
        </p>
        
        {/* Decorations */}
        <div className="absolute top-2 left-4 text-3xl opacity-60">✍️</div>
        <div className="absolute bottom-2 right-4 text-3xl opacity-60">🎙️</div>
      </div>

      <FilterBoard 
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedDifficulties={selectedDifficulties}
        setSelectedDifficulties={setSelectedDifficulties}
      />

      <div className="w-full relative flex justify-center items-end mt-4 mb-4">
        {/* Main interactive area */}
        <div className="relative z-10 w-full flex justify-center gap-12 items-center flex-wrap">
          <div className="flex flex-col items-center">
            {/* Main Character sits near spin machine */}
            <DoodleCharacter state={charState} isMain={true} />
            <SlotMachine onSpin={generateTopic} isSpinning={isSpinning} />
          </div>

          <div className="min-w-[300px] flex transform -translate-y-4">
            <TopicCard topic={currentTopic} />
          </div>
        </div>
      </div>

      <div className="w-full flex justify-center mt-12 mb-8 gap-20 flex-wrap lg:flex-nowrap">
        {/* Frameworks left side */}
        <div className="w-full max-w-md">
          <Frameworks />
        </div>

        {/* Timer right side, with a side character */}
        <div className="w-full max-w-sm flex flex-col items-center">
          <DoodleCharacter state={timerState} />
          <Timer setGlobalState={setTimerState} />
        </div>
      </div>
      
      <div className="w-full text-center mt-auto font-patrick text-sm opacity-60 p-4 doodle-border bg-white mt-8 rotate-[-1deg] max-w-sm mx-auto">
        Made with love • Scribbles everywhere ❤️
      </div>
    </div>
  );
}

export default App;
