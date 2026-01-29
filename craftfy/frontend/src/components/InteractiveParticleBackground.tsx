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
  waveAmplitude: number;

  constructor(canvasWidth: number, canvasHeight: number) {
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * canvasHeight;
    this.size = Math.random() * 2.5 + 0.5;
    this.baseSpeedX = (Math.random() - 0.5) * 0.3;
    this.baseSpeedY = (Math.random() - 0.5) * 0.3;
    this.speedX = this.baseSpeedX;
    this.speedY = this.baseSpeedY;
    this.baseOpacity = Math.random() * 0.5 + 0.25;
    this.opacity = this.baseOpacity;
    this.phase = Math.random() * Math.PI * 2;
    this.waveAmplitude = Math.random() * 0.25 + 0.15;
    this.color = Math.random() > 0.5 ? '147, 51, 234' : '59, 130, 246';
  }

  update(canvasWidth: number, canvasHeight: number, time: number, mouseX: number, mouseY: number) {
    // Mouse interaction with throttling
    if (mouseX > 0 && mouseY > 0) {
      const dx = mouseX - this.x;
      const dy = mouseY - this.y;
      const distanceSquared = dx * dx + dy * dy;
      const maxDistanceSquared = 180 * 180;

      if (distanceSquared < maxDistanceSquared) {
        const distance = Math.sqrt(distanceSquared);
        const force = (1 - distance / 180) * 0.4;
        const angle = Math.atan2(dy, dx);
        this.speedX -= Math.cos(angle) * force;
        this.speedY -= Math.sin(angle) * force;
      }
    }

    const wave = Math.sin(time * 0.0007 + this.phase) * this.waveAmplitude;
    this.speedX = this.speedX * 0.96 + (this.baseSpeedX + wave) * 0.04;
    this.speedY = this.speedY * 0.96 + (this.baseSpeedY + Math.cos(time * 0.0007 + this.phase) * this.waveAmplitude) * 0.04;

    this.x += this.speedX;
    this.y += this.speedY;

    this.opacity = this.baseOpacity + Math.sin(time * 0.0012 + this.phase) * 0.18;

    if (this.x > canvasWidth) this.x = 0;
    if (this.x < 0) this.x = canvasWidth;
    if (this.y > canvasHeight) this.y = 0;
    if (this.y < 0) this.y = canvasHeight;
  }

  draw(context: CanvasRenderingContext2D) {
    context.save();
    context.globalAlpha = this.opacity;
    
    const gradient = context.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2.5);
    gradient.addColorStop(0, `rgba(${this.color}, ${this.opacity})`);
    gradient.addColorStop(0.5, `rgba(${this.color}, ${this.opacity * 0.4})`);
    gradient.addColorStop(1, `rgba(${this.color}, 0)`);
    
    context.fillStyle = gradient;
    context.beginPath();
    context.arc(this.x, this.y, this.size * 2.5, 0, Math.PI * 2);
    context.fill();
    
    context.fillStyle = `rgb(${this.color})`;
    context.shadowBlur = 15;
    context.shadowColor = `rgba(${this.color}, ${this.opacity * 0.8})`;
    context.beginPath();
    context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    context.fill();
    
    context.restore();
  }
}

export default function InteractiveParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationFrameRef = useRef<number | undefined>(undefined);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { 
      alpha: true,
      desynchronized: true,
    });
    if (!ctx) return;

    const resizeCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Throttled mouse tracking
    let mouseTimeout: NodeJS.Timeout;
    const handleMouseMove = (e: MouseEvent) => {
      clearTimeout(mouseTimeout);
      mouseRef.current = { x: e.clientX, y: e.clientY };
      mouseTimeout = setTimeout(() => {
        mouseRef.current = { x: 0, y: 0 };
      }, 100);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 50 : 85;

    particlesRef.current = [];
    for (let i = 0; i < particleCount; i++) {
      particlesRef.current.push(new Particle(window.innerWidth, window.innerHeight));
    }

    let lastTime = 0;
    const targetFPS = 60;
    const frameInterval = 1000 / targetFPS;

    const animate = (currentTime: number) => {
      if (!canvas || !ctx) return;

      const deltaTime = currentTime - lastTime;

      if (deltaTime >= frameInterval) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        particlesRef.current.forEach((particle) => {
          particle.update(window.innerWidth, window.innerHeight, currentTime, mouseRef.current.x, mouseRef.current.y);
          particle.draw(ctx);
        });

        const maxDistance = isMobile ? 110 : 140;
        const maxDistanceSquared = maxDistance * maxDistance;
        
        particlesRef.current.forEach((particleA, indexA) => {
          particlesRef.current.slice(indexA + 1, indexA + 4).forEach((particleB) => {
            const dx = particleA.x - particleB.x;
            const dy = particleA.y - particleB.y;
            const distanceSquared = dx * dx + dy * dy;

            if (distanceSquared < maxDistanceSquared) {
              const distance = Math.sqrt(distanceSquared);
              const opacity = 0.18 * (1 - distance / maxDistance);
              const gradient = ctx.createLinearGradient(particleA.x, particleA.y, particleB.x, particleB.y);
              gradient.addColorStop(0, `rgba(147, 51, 234, ${opacity})`);
              gradient.addColorStop(1, `rgba(59, 130, 246, ${opacity})`);
              
              ctx.save();
              ctx.strokeStyle = gradient;
              ctx.lineWidth = 0.8;
              ctx.shadowBlur = 8;
              ctx.shadowColor = `rgba(147, 51, 234, ${opacity * 0.6})`;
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
      window.removeEventListener('mousemove', handleMouseMove);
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
        opacity: 0.45,
        willChange: 'opacity',
        transform: 'translateZ(0)',
      }}
    />
  );
}
