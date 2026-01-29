import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import RankCard from '@/components/RankCard';
import Footer from '@/components/Footer';
import InteractiveParticleBackground from '@/components/InteractiveParticleBackground';
import PlayerCounter from '@/components/PlayerCounter';

const ranks = [
  {
    name: 'HERO',
    price: 60,
    color: 'from-blue-500 to-cyan-400',
    prefixColor: '#00BFFF',
    prefixText: '[HERO]',
    kit: 'Diamond Armor Set, Diamond Sword (Sharpness II), 16x Golden Apples, 2x Spawners',
    hasFly: false,
  },
  {
    name: 'HUNTER',
    price: 120,
    color: 'from-green-500 to-emerald-400',
    prefixColor: '#00FF7F',
    prefixText: '[HUNTER]',
    kit: 'Enchanted Diamond Armor, Diamond Sword (Sharpness III), Bow (Power II), 32x Golden Apples, 4x Spawners',
    hasFly: false,
  },
  {
    name: 'ASSASSIN',
    price: 240,
    color: 'from-red-500 to-orange-400',
    prefixColor: '#FF4500',
    prefixText: '[ASSASSIN]',
    kit: 'Netherite Armor Set, Netherite Sword (Sharpness IV), Bow (Power III), 64x Golden Apples, 8x Spawners',
    hasFly: false,
  },
  {
    name: 'WARLORD',
    price: 480,
    color: 'from-yellow-500 to-amber-400',
    prefixColor: '#FFD700',
    prefixText: '[WARLORD]',
    kit: 'Enchanted Netherite Armor (Protection IV), Netherite Sword (Sharpness V), Trident, 128x Golden Apples, 16x Spawners',
    hasFly: false,
  },
  {
    name: 'SHADOW',
    price: 800,
    color: 'from-purple-600 via-violet-500 to-fuchsia-500',
    prefixColor: '#9D00FF',
    prefixText: '[SHADOW]',
    kit: 'Maxed Netherite Armor (Protection V), Netherite Sword (Sharpness V, Fire Aspect II), Elytra, 256x Golden Apples, 32x Spawners',
    hasFly: true,
    isPremium: true,
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const ranksRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToRanks = () => {
    if (!ranksRef.current) return;
    
    const targetPosition = ranksRef.current.offsetTop - 80;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 1400;
    let start: number | null = null;

    const easeInOutQuart = (t: number): number => {
      return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
    };

    const animation = (currentTime: number) => {
      if (start === null) start = currentTime;
      const timeElapsed = currentTime - start;
      const progress = Math.min(timeElapsed / duration, 1);
      const ease = easeInOutQuart(progress);
      
      window.scrollTo(0, startPosition + distance * ease);
      
      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  };

  useEffect(() => {
    const img = new Image();
    img.src = '/assets/generated/gaming-background.dim_1920x1080.png';
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden pt-16">
      <InteractiveParticleBackground />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30 transition-opacity duration-1000 animate-subtle-zoom"
          style={{ backgroundImage: 'url(/assets/generated/gaming-background.dim_1920x1080.png)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        
        {/* Ambient light pulses */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px] animate-pulse-glow-ambient" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-[120px] animate-pulse-glow-ambient-delayed" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className={`mb-8 transition-all duration-1200 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}>
            <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tight">
              <span className="bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan bg-clip-text text-transparent animate-gradient-flow drop-shadow-glow">
                CRAFTFY
              </span>
            </h1>
            <h2 className={`text-4xl md:text-6xl font-bold text-white mb-6 transition-all duration-1200 ease-out delay-200 ${
              isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-8 blur-sm'
            }`}>
              SERVER RANKS
            </h2>
            <p className={`text-lg md:text-xl text-muted-foreground mb-2 transition-all duration-1200 ease-out delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              Created by <span className="text-neon-purple font-semibold">HS BOYZ</span>
            </p>
            <p className={`text-base md:text-lg text-muted-foreground/80 max-w-2xl mx-auto mb-6 transition-all duration-1200 ease-out delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              Unlock exclusive perks, powerful kits, and dominate the server with premium ranks
            </p>

            {/* Live Player Counter */}
            <div className={`flex justify-center mb-8 transition-all duration-1200 ease-out delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <PlayerCounter />
            </div>
          </div>
          
          <Button
            size="lg"
            onClick={scrollToRanks}
            className={`bg-gradient-to-r from-neon-purple to-neon-blue hover:from-neon-purple/80 hover:to-neon-blue/80 text-white font-bold text-lg px-12 py-6 rounded-full shadow-neon-purple hover:shadow-neon-purple-xl transition-all duration-700 ease-out transform hover:scale-110 active:scale-95 animate-float-subtle ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            <span className="relative z-10">View Ranks</span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-purple to-neon-blue opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700" />
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-smooth-slow">
          <div className="w-6 h-10 border-2 border-neon-purple rounded-full flex items-start justify-center p-2 shadow-neon-purple">
            <div className="w-1 h-3 bg-neon-purple rounded-full animate-scroll-smooth" />
          </div>
        </div>
      </section>

      {/* Ranks Section */}
      <section ref={ranksRef} className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <span className="bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent drop-shadow-glow">
                CHOOSE YOUR RANK
              </span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Select the perfect rank to enhance your gameplay experience
            </p>
            <p className="text-sm text-muted-foreground/60 mt-2">
              Powered by <span className="text-neon-purple">HS BOYZ</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ranks.map((rank, index) => (
              <RankCard
                key={rank.name}
                rank={rank}
                index={index}
                onBuyClick={() => navigate({ to: '/buy' })}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
