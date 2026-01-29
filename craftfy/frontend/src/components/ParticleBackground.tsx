import { useEffect, useRef } from 'react';

// Particle class definition
class Particle {
  x: number;
  y: number;
  size: number;
  baseSpeedX: number;
  baseSpeedY: number;
  speedX: number;
  speedY: number;
  opacity: number;
  baseOpacity: number;
  color: string;
  phase: number;

  constructor(canvasWidth: number, canvasHeight: number) {
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * canvasHeight;
    this.size = Math.random() * 2 + 0.5;
    this.baseSpeedX = (Math.random() - 0.5) * 0.25;
    this.baseSpeedY = (Math.random() - 0.5) * 0.25;
    this.speedX = this.baseSpeedX;
    this.speedY = this.baseSpeedY;
    this.baseOpacity = Math.random() * 0.4 + 0.2;
    this.opacity = this.baseOpacity;
    this.phase = Math.random() * Math.PI * 2;
    this.color = Math.random() > 0.5 ? '147, 51, 234' : '59, 130, 246';
  }

  update(canvasWidth: number, canvasHeight: number, time: number) {
    const wave = Math.sin(time * 0.0008 + this.phase) * 0.15;
    this.speedX = this.baseSpeedX + wave;
    this.speedY = this.baseSpeedY + Math.cos(time * 0.0008 + this.phase) * 0.15;

    this.x += this.speedX;
    this.y += this.speedY;

    this.opacity = this.baseOpacity + Math.sin(time * 0.0015 + this.phase) * 0.12;

    if (this.x > canvasWidth) this.x = 0;
    if (this.x < 0) this.x = canvasWidth;
    if (this.y > canvasHeight) this.y = 0;
    if (this.y < 0) this.y = canvasHeight;
  }

  draw(context: CanvasRenderingContext2D) {
    context.save();
    context.globalAlpha = this.opacity;
    context.fillStyle = `rgb(${this.color})`;
    context.shadowBlur = 12;
    context.shadowColor = `rgba(${this.color}, ${this.opacity * 0.8})`;
    context.beginPath();
    context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { 
      alpha: true,
      desynchronized: true, // Better performance
    });
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio, 2); // Cap at 2x for performance
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create particles
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 40 : 70;

    particlesRef.current = [];
    for (let i = 0; i < particleCount; i++) {
      particlesRef.current.push(new Particle(window.innerWidth, window.innerHeight));
    }

    // Optimized animation loop with throttling
    let lastTime = 0;
    const targetFPS = 60;
    const frameInterval = 1000 / targetFPS;

    const animate = (currentTime: number) => {
      if (!canvas || !ctx) return;

      const deltaTime = currentTime - lastTime;

      if (deltaTime >= frameInterval) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        particlesRef.current.forEach((particle) => {
          particle.update(window.innerWidth, window.innerHeight, currentTime);
          particle.draw(ctx);
        });

        // Optimized connection drawing
        const maxDistance = isMobile ? 100 : 130;
        particlesRef.current.forEach((particleA, indexA) => {
          particlesRef.current.slice(indexA + 1, indexA + 4).forEach((particleB) => {
            const dx = particleA.x - particleB.x;
            const dy = particleA.y - particleB.y;
            const distanceSquared = dx * dx + dy * dy;
            const maxDistanceSquared = maxDistance * maxDistance;

            if (distanceSquared < maxDistanceSquared) {
              const distance = Math.sqrt(distanceSquared);
              const opacity = 0.12 * (1 - distance / maxDistance);
              ctx.save();
              ctx.globalAlpha = opacity;
              ctx.strokeStyle = 'rgb(147, 51, 234)';
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(particleA.x, particleA.y);
              ctx.lineTo(particleB.x, particleB.y);
              ctx.stroke();
              ctx.restore();
            }
          });
        });

        lastTime = currentTime - (deltaTime % frameInterval);
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current !== undefined) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ 
        opacity: 0.35,
        willChange: 'opacity',
        transform: 'translateZ(0)',
      }}
    />
  );
}
