import { useState, useEffect } from "react";
import Memories from "./Memories";
import "./loveWorld.css";

export default function LoveWorld() {
  const [showMemories, setShowMemories] = useState(false);

  const [index, setIndex] = useState(0);
  const messages = [
  "I don’t just love you… I adore every part of you 💖",
  "You are my favorite reason to smile every day 🌙",
  "With you, even silence feels beautiful ✨",
  "You are my safe place, my happiness, my home ❤️",
  "Loving you is the best thing I’ve ever done 💕",
  ];

  const [text, setText] = useState("");

  useEffect(() => {
    if (index >= messages.length) return;

    let i = 0;
    const current = messages[index];
    setText("");

    const typing = setInterval(() => {
      setText(current.slice(0, i));
      i++;

      if (i > current.length) {
        clearInterval(typing);
        setTimeout(() => setIndex((p) => p + 1), 1200);
      }
    }, 40);

    return () => clearInterval(typing);
  }, [index]);

  if (showMemories) {
    return <Memories />;
  }

  return (
    <div className="love-root">

      <div className="love-content">
        <h1>{text}</h1>
      </div>

      {index >= messages.length && (
        <button
          className="memories-btn"
          onClick={() => setShowMemories(true)}
        >
          See Our Memories 💕
        </button>
      )}
    </div>
  );
}