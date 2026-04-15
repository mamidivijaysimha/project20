import { useEffect } from "react";
import "./paper.css";

export default function PaperBurst({ trigger }) {
  useEffect(() => {
    if (!trigger) return;

    let running = true;
    const papers = [];

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight * 0.35; // slightly higher cake target

    const createPaper = (side) => {
      const el = document.createElement("div");
      el.className = "paper";

      const colors = ["#ff4d6d", "#ffd166", "#06d6a0", "#118ab2", "#ff99c8"];
      el.style.background =
        colors[Math.floor(Math.random() * colors.length)];

      document.body.appendChild(el);

      // 🎯 spawn bottom left/right
      const x =
        side === "left"
          ? Math.random() * window.innerWidth * 0.3
          : window.innerWidth * 0.7 + Math.random() * window.innerWidth * 0.3;

      const y = window.innerHeight - 30;

      el.style.transform = `translate(${x}px, ${y}px)`;

      // 🚀 HIGHER THROW FORCE
      const vx = (centerX - x) * 0.03 + (Math.random() * 6 - 3);
      const vy = (centerY - y) * 0.03 - (18 + Math.random() * 10); // ⬅️ higher upward force

      papers.push({
        el,
        x,
        y,
        vx,
        vy,
        gravity: 0.35, // slower fall → more airtime
        rot: Math.random() * 360,
        rotSpeed: (Math.random() * 10 - 5),
      });

      // longer life so you SEE them
      setTimeout(() => el.remove(), 5000);
    };

    const animate = () => {
      if (!running) return;

      for (let i = papers.length - 1; i >= 0; i--) {
        const p = papers[i];

        p.vy += p.gravity;

        p.x += p.vx;
        p.y += p.vy;

        p.rot += p.rotSpeed;

        p.el.style.transform = `
          translate(${p.x}px, ${p.y}px)
          rotate(${p.rot}deg)
        `;

        if (p.y > window.innerHeight + 300) {
          p.el.remove();
          papers.splice(i, 1);
        }
      }

      requestAnimationFrame(animate);
    };

    const burst = () => {
      if (!running) return;

      // 🎉 MORE PAPERS
      for (let i = 0; i < 60; i++) {
        createPaper(i % 2 === 0 ? "left" : "right");
      }

      setTimeout(burst, 1800);
    };

    burst();
    animate();

    return () => {
      running = false;
      papers.forEach((p) => p.el.remove());
    };
  }, [trigger]);

  return null;
}