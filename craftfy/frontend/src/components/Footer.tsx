import { SiDiscord, SiInstagram } from 'react-icons/si';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/50 bg-card/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              © 2026 <span className="text-neon-purple font-semibold">HS BOYZ</span> – Crafted for{' '}
              <span className="text-neon-blue font-semibold">Craftfy</span>
            </p>
            <p className="text-xs text-muted-foreground/60 mt-1">
              Built with <Heart className="inline h-3 w-3 text-red-500 fill-red-500 animate-pulse-subtle" /> using{' '}
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neon-purple hover:text-neon-blue transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://discord.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-neon-purple transition-all duration-300 transform hover:scale-110"
              aria-label="Discord"
            >
              <SiDiscord className="h-6 w-6" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-neon-purple transition-all duration-300 transform hover:scale-110"
              aria-label="Instagram"
            >
              <SiInstagram className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
