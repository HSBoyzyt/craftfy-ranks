import { useNavigate, useRouterState } from '@tanstack/react-router';
import LoginButton from './LoginButton';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const isHomePage = routerState.location.pathname === '/';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-neon-purple/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <button
            onClick={() => navigate({ to: '/' })}
            className="flex items-center space-x-2 group transition-all duration-300"
          >
            <span className="text-xl sm:text-2xl font-black bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent group-hover:scale-105 transition-transform">
              CRAFTFY
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <LoginButton />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-neon-purple hover:text-neon-blue hover:bg-neon-purple/10"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-neon-purple/20 animate-fade-in">
            <div className="flex flex-col space-y-3">
              <LoginButton />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
