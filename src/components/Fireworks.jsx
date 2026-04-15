import { useEffect, useRef } from "react";
import "./fireworks.css";

export default function Fireworks() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let fireworks = [];
    let particles = [];

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener("resize", () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });

    class Firework {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.targetY = Math.random() * (canvas.height / 2);
        this.speed = 5;
      }

      update() {
        this.y -= this.speed;

        if (this.y <= this.targetY) {
          this.explode();
          return false;
        }
        return true;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "white";

        /* glow */
        ctx.shadowBlur = 10;
        ctx.shadowColor = "white";

        ctx.fill();
      }

      explode() {
        for (let i = 0; i < 80; i++) {
          particles.push(new Particle(this.x, this.y));
        }
      }
    }

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 6 + 2;
        this.life = 100;
        this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
      }

      update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.speed *= 0.95;
        this.life--;
        return this.life > 0;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);

        ctx.fillStyle = this.color;

        /* glow */
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;

        ctx.fill();
      }
    }

    function animate() {
      /* ✅ CLEAR ONLY (no black layer) */
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (Math.random() < 0.04) {
        fireworks.push(new Firework());
      }

      fireworks = fireworks.filter(f => {
        f.draw();
        return f.update();
      });

      particles = particles.filter(p => {
        p.draw();
        return p.update();
      });

      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  return <canvas ref={canvasRef} className="fireworks-canvas"></canvas>;
}