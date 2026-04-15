import { useEffect } from "react";
import "./cursorHearts.css";

export default function CursorHearts() {
  useEffect(() => {
    const createHeart = (x, y) => {
      const heart = document.createElement("div");
      heart.className = "heart";
      heart.style.left = x + "px";
      heart.style.top = y + "px";

      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 2000);
    };

    const handleMove = (e) => {
      createHeart(e.clientX, e.clientY);
    };

    window.addEventListener("mousemove", handleMove);

    return () => {
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return null;
}