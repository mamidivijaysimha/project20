import { useEffect, useState } from "react";
import "./stars.css";

export default function Stars() {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const generated = [];
    for (let i = 0; i < 70; i++) {
      generated.push({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 10 + 12,
        delay: Math.random() * 5,
        duration: Math.random() * 2 + 2
      });
    }
    setStars(generated);
  }, []);

  return (
    <div className="stars-container">
      {stars.map((star) => (
        <span
          key={star.id}
          className="star"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            fontSize: `${star.size}px`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`
          }}
        >
          ⭐
        </span>
      ))}
    </div>
  );
}