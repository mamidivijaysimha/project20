import { useState, useEffect } from "react";
import Stars from "./components/Stars";
import CursorHearts from "./components/CursorHearts";
import Fireworks from "./components/Fireworks";
import Cake from "./components/Cake";
import LoveWorld from "./components/LoveWorld";
import Memories from "./components/Memories"; // 💖 NEW
import "./App.css";

export default function App() {
  const fullText = "Happy Birthday Beautiful 💖";

  const [text, setText] = useState("");
  const [showButton, setShowButton] = useState(false);

  const [start, setStart] = useState(false);        // 🎂 cake
  const [loveWorld, setLoveWorld] = useState(false); // 💖 love world
  const [memories, setMemories] = useState(false);   // 📸 memories

  // 🎉 typing intro
  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setText(fullText.slice(0, index + 1));
      index++;

      if (index === fullText.length) {
        clearInterval(interval);
        setTimeout(() => setShowButton(true), 500);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">

      {/* 🌟 effects */}
      <Stars />
      <CursorHearts />
      <Fireworks />

      {/* 🎉 INTRO */}
      {!start && !loveWorld && !memories && (
        <div className="content">
          <h1 className="typing">{text}</h1>

          <p className="subtitle">
            Today is all about celebrating you and the joy you bring to my life
          </p>

          {showButton && (
            <button
              className="start-btn fade-btn"
              onClick={() => setStart(true)}
            >
              Start the Celebration 🎉
            </button>
          )}
        </div>
      )}

      {/* 🎂 CAKE */}
      {start && !loveWorld && !memories && (
        <Cake onEnterLove={() => setLoveWorld(true)} />
      )}

      {/* 💖 LOVE WORLD */}
      {loveWorld && !memories && (
        <LoveWorld onEnterMemories={() => setMemories(true)} />
      )}

      {/* 📸 MEMORIES */}
      {memories && (
        <Memories />
      )}

    </div>
  );
}