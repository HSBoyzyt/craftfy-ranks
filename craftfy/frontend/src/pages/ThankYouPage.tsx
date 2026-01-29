import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Footer from '@/components/Footer';
import InteractiveParticleBackground from '@/components/InteractiveParticleBackground';
import { CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ThankYouPage() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-16">
      <InteractiveParticleBackground />
      
      {/* Ambient light pulses */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-neon-purple/15 rounded-full blur-[120px] animate-pulse-glow-ambient" />
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-neon-blue/15 rounded-full blur-[120px] animate-pulse-glow-ambient-delayed" />
      </div>
      
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className={`w-full max-w-lg relative z-10 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0 scale-100 blur-0' : 'opacity-0 translate-y-12 scale-95 blur-sm'
        }`}>
          <Card className="border-neon-purple/20 bg-card/80 backdrop-blur-xl shadow-neon-purple-xl text-center hover:shadow-neon-purple-2xl transition-all duration-700">
            <CardContent className="pt-12 pb-8 px-8">
              <div className="mb-6 flex justify-center">
                <div className="relative animate-check-entrance">
                  <CheckCircle2 className="h-24 w-24 text-neon-purple drop-shadow-glow" />
                  <div className="absolute inset-0 h-24 w-24 text-neon-purple animate-ping-slow opacity-20">
                    <CheckCircle2 className="h-24 w-24" />
                  </div>
                  <div className="absolute inset-0 h-24 w-24 bg-neon-purple/20 rounded-full blur-2xl animate-pulse-glow-ambient" />
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-black mb-4 animate-fade-in-up">
                <span className="bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent drop-shadow-glow">
                  THANK YOU!
                </span>
              </h1>

              <p className="text-xl text-foreground mb-2 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                We will contact you soon
              </p>

              <p className="text-muted-foreground mb-8 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                Your purchase request has been received. Our team will reach out to you shortly to complete the transaction.
              </p>

              <div className="mb-8 py-4 px-6 bg-neon-purple/10 border border-neon-purple/20 rounded-lg shadow-neon-glow animate-fade-in-up hover:bg-neon-purple/15 transition-all duration-500" style={{ animationDelay: '300ms' }}>
                <p className="text-sm text-muted-foreground">
                  Check your Discord and WhatsApp for updates
                </p>
              </div>

              <Button
                onClick={() => navigate({ to: '/' })}
                className="bg-gradient-to-r from-neon-purple to-neon-blue hover:from-neon-purple/80 hover:to-neon-blue/80 text-white font-bold px-8 py-6 rounded-lg shadow-neon-purple-lg hover:shadow-neon-purple-xl transition-all duration-700 transform hover:scale-110 active:scale-95 animate-fade-in-up group relative overflow-hidden"
                style={{ animationDelay: '400ms' }}
              >
                <span className="relative z-10">Back to Home</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl" />
              </Button>

              <div className="mt-8 pt-6 border-t border-border/50 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
                <p className="text-xs text-muted-foreground/60">
                  Crafted with excellence by{' '}
                  <span className="text-neon-purple font-semibold">HS BOYZ</span>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
