import { useEffect } from "react";
import "./memories.css";

const images = [
  { src: "/img1.jpeg", text: "My favorite smile 💖" },
  { src: "/img2.jpeg", text: "Beautiful memories ✨" },
  { src: "/img3.jpeg", text: "My happiness ❤️" },
  { src: "/img4.jpeg", text: "Forever moment 💕" },
];

export default function Memories() {

  // 🎵 play music
  useEffect(() => {
    const audio = new Audio("/love-song.mp3");
    audio.loop = true;
    audio.play().catch(() => console.log("User interaction needed"));
  }, []);

  return (
    <div className="memories">

      {images.map((img, i) => (
        <div
          key={i}
          className={`photo photo-${i}`}
        >
          <img src={img.src} alt="" />

          <div className="hover-text">
            {img.text}
          </div>
        </div>
      ))}

      <button className="message-btn">
        My Message ❤️
      </button>

    </div>
  );
}