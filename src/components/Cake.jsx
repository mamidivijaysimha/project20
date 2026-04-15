import { useState } from "react";
import "./cake.css";
import PaperBurst from "./PaperBurst";

export default function Cake({ onEnterLove }) {
  const [blown, setBlown] = useState(false);

  return (
    <div className="cake-scene">

      {/* 🎉 PAPER BURST */}
      <PaperBurst trigger={blown} />

      <div className="cake">
        <div className="layer bottom"></div>
        <div className="layer middle"></div>
        <div className="layer top"></div>

        <div className="cream c1"></div>
        <div className="cream c2"></div>
        <div className="cream c3"></div>

        <div className="candle">
          {!blown && (
            <div
              className="flame"
              onClick={() => setBlown(true)}
            ></div>
          )}

          {blown && <div className="smoke"></div>}
        </div>
      </div>

      {/* 🎉 instruction */}
      {!blown && (
        <p className="instruction">
          Click on the fire to blow it away 💫
        </p>
      )}

      {/* 🎂 AFTER BLOWING */}
      {blown && (
        <>
          <h2 className="birthday-text">
            Happy Birthday Chula 🤗💖
          </h2>

          <button
            className="next-btn"
            onClick={onEnterLove}   // ✅ IMPORTANT FIX
          >
            Enter My World 💕
          </button>
        </>
      )}
    </div>
  );
}