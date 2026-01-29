import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, Shield, Sword, Package } from 'lucide-react';

interface RankCardProps {
  rank: {
    name: string;
    price: number;
    color: string;
    prefixColor: string;
    prefixText: string;
    kit: string;
    hasFly: boolean;
    isPremium?: boolean;
  };
  index: number;
  onBuyClick: () => void;
}

export default function RankCard({ rank, index, onBuyClick }: RankCardProps) {
  const isPremium = rank.isPremium;
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePosition({ x, y });
  };

  const parallaxStyle = isHovering
    ? {
        transform: `perspective(1000px) rotateX(${(mousePosition.y - 0.5) * -6}deg) rotateY(${(mousePosition.x - 0.5) * 6}deg) translateZ(8px) scale(1.02)`,
      }
    : {};

  return (
    <Card
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        setIsHovering(false);
        setIsClicking(false);
      }}
      onMouseDown={() => setIsClicking(true)}
      onMouseUp={() => setIsClicking(false)}
      className={`relative overflow-hidden border-2 transition-all duration-500 ease-out-quart ${
        isPremium
          ? 'border-neon-purple shadow-neon-purple-xl animate-pulse-glow-premium lg:col-span-3 lg:max-w-2xl lg:mx-auto'
          : 'border-neon-blue/30 hover:border-neon-blue hover:shadow-neon-blue-lg'
      } bg-card/80 backdrop-blur-sm ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${isClicking ? 'scale-[0.98]' : ''}`}
      style={{
        transitionDelay: `${index * 100}ms`,
        ...parallaxStyle,
        willChange: 'transform, opacity',
        transform: `${parallaxStyle.transform || ''} translateZ(0)`,
      }}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${rank.color} opacity-5 transition-opacity duration-500 ${
          isPremium ? 'animate-gradient-rotate' : ''
        } ${isHovering ? 'opacity-10' : ''}`}
      />

      {isHovering && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-400"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(147, 51, 234, 0.12), transparent 50%)`,
          }}
        />
      )}

      {isPremium && (
        <div className="absolute top-4 right-4 z-10 animate-float-badge">
          <Badge className="bg-gradient-to-r from-neon-purple to-neon-blue text-white font-bold px-3 py-1 shadow-neon-purple-lg animate-pulse-subtle-smooth transition-all duration-500 hover:scale-110">
            <Zap className="h-3 w-3 mr-1 inline animate-pulse" />
            Only Rank with Fly
          </Badge>
        </div>
      )}

      <CardHeader className="relative z-10 pb-4">
        <div className="flex items-center justify-between mb-2">
          <CardTitle className={`text-3xl font-black transition-all duration-500 ${isPremium ? 'text-4xl' : ''} ${isHovering ? 'scale-105' : ''}`}>
            <span className={`bg-gradient-to-r ${rank.color} bg-clip-text text-transparent drop-shadow-glow`}>
              {rank.name}
            </span>
          </CardTitle>
        </div>
        <div className="flex items-baseline gap-2">
          <span className={`text-3xl font-bold text-foreground transition-all duration-400 ${isHovering ? 'scale-110 text-neon-purple' : ''}`}>
            ₹{rank.price}
          </span>
          <span className="text-sm text-muted-foreground">one-time</span>
        </div>
      </CardHeader>

      <CardContent className="relative z-10 space-y-4">
        <div className={`p-3 bg-background/50 rounded-lg border border-border/50 transition-all duration-500 hover:bg-background/70 hover:border-border hover:shadow-neon-glow ${isHovering ? 'translate-x-1' : ''}`}>
          <div className="flex items-center gap-2 mb-1">
            <Shield className="h-4 w-4 text-muted-foreground transition-transform duration-400 hover:scale-125 hover:rotate-12" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Exclusive Prefix
            </span>
          </div>
          <p className="font-mono font-bold transition-all duration-400" style={{ color: rank.prefixColor }}>
            {rank.prefixText}
          </p>
        </div>

        <div className={`p-3 bg-background/50 rounded-lg border border-border/50 transition-all duration-500 hover:bg-background/70 hover:border-border hover:shadow-neon-glow ${isHovering ? 'translate-x-1' : ''}`} style={{ transitionDelay: '40ms' }}>
          <div className="flex items-center gap-2 mb-2">
            <Package className="h-4 w-4 text-muted-foreground transition-transform duration-400 hover:scale-125 hover:rotate-12" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Kit Contents
            </span>
          </div>
          <p className="text-sm text-foreground/90 leading-relaxed">{rank.kit}</p>
        </div>

        <div className={`p-3 bg-background/50 rounded-lg border border-border/50 transition-all duration-500 hover:bg-background/70 hover:border-border hover:shadow-neon-glow ${isHovering ? 'translate-x-1' : ''}`} style={{ transitionDelay: '80ms' }}>
          <div className="flex items-center gap-2 mb-1">
            <Sword className="h-4 w-4 text-muted-foreground transition-transform duration-400 hover:scale-125 hover:rotate-12" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Fly Access
            </span>
          </div>
          <p className={`text-sm font-semibold transition-all duration-400 ${rank.hasFly ? 'text-neon-purple' : 'text-muted-foreground'}`}>
            {rank.hasFly ? '✓ Fly — Overworld only' : '✗ No fly access'}
          </p>
        </div>

        <div className="pt-2 pb-1 text-center">
          <p className="text-xs text-muted-foreground/50 transition-colors duration-400 hover:text-muted-foreground/70">
            by <span className="text-neon-purple/70">HS BOYZ</span>
          </p>
        </div>

        <Button
          onClick={onBuyClick}
          className={`w-full font-bold py-6 rounded-lg transition-all duration-500 ease-out-quart transform hover:scale-105 active:scale-[0.97] group relative overflow-hidden ${
            isPremium
              ? 'bg-gradient-to-r from-neon-purple to-neon-blue hover:from-neon-purple/80 hover:to-neon-blue/80 shadow-neon-purple-lg hover:shadow-neon-purple-xl text-white'
              : 'bg-gradient-to-r from-neon-blue/80 to-neon-cyan/80 hover:from-neon-blue hover:to-neon-cyan shadow-neon-blue-lg hover:shadow-neon-blue-xl text-white'
          }`}
          style={{
            willChange: 'transform',
            transform: 'translateZ(0)',
          }}
        >
          <span className="relative z-10">Buy Now</span>
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </Button>
      </CardContent>
    </Card>
  );
}
