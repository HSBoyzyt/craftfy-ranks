import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Footer from '@/components/Footer';
import InteractiveParticleBackground from '@/components/InteractiveParticleBackground';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useSubmitRankSubmission } from '../hooks/useQueries';
import { toast } from 'sonner';

export default function BuyFormPage() {
  const navigate = useNavigate();
  const submitRankSubmission = useSubmitRankSubmission();
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    minecraftUsername: '',
    discordId: '',
    whatsappNumber: '',
  });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await submitRankSubmission.mutateAsync({
        username: formData.minecraftUsername,
        discordId: formData.discordId,
        whatsappNumber: formData.whatsappNumber,
      });
      
      toast.success('Submission successful!');
      navigate({ to: '/thank-you' });
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('Failed to submit form. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-16">
      <InteractiveParticleBackground />
      
      {/* Ambient light pulses */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-neon-purple/15 rounded-full blur-[120px] animate-pulse-glow-ambient" />
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-neon-blue/15 rounded-full blur-[120px] animate-pulse-glow-ambient-delayed" />
      </div>
      
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className={`w-full max-w-md relative z-10 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-12 blur-sm'
        }`}>
          <Button
            variant="ghost"
            onClick={() => navigate({ to: '/' })}
            className="mb-6 text-muted-foreground hover:text-neon-purple transition-all duration-500 hover:scale-105 hover:translate-x-1"
          >
            <ArrowLeft className="mr-2 h-4 w-4 transition-transform duration-500 group-hover:-translate-x-1" />
            Back to Ranks
          </Button>

          <Card className="border-neon-purple/20 bg-card/80 backdrop-blur-xl shadow-neon-purple-lg hover:shadow-neon-purple-xl transition-all duration-700 hover:scale-[1.01]">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-black">
                <span className="bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent drop-shadow-glow">
                  PURCHASE RANK
                </span>
              </CardTitle>
              <CardDescription className="text-base">
                Fill in your details and we'll contact you soon
              </CardDescription>
              <p className="text-xs text-muted-foreground/60 mt-2">
                by <span className="text-neon-purple">HS BOYZ</span>
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="minecraftUsername" className="text-foreground">
                    Minecraft Username
                  </Label>
                  <Input
                    id="minecraftUsername"
                    name="minecraftUsername"
                    type="text"
                    required
                    value={formData.minecraftUsername}
                    onChange={handleChange}
                    placeholder="Enter your Minecraft username"
                    className="bg-background/50 border-neon-purple/30 focus:border-neon-purple focus:shadow-neon-glow transition-all duration-500"
                    disabled={submitRankSubmission.isPending}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="discordId" className="text-foreground">
                    Discord ID
                  </Label>
                  <Input
                    id="discordId"
                    name="discordId"
                    type="text"
                    required
                    value={formData.discordId}
                    onChange={handleChange}
                    placeholder="username#1234"
                    className="bg-background/50 border-neon-purple/30 focus:border-neon-purple focus:shadow-neon-glow transition-all duration-500"
                    disabled={submitRankSubmission.isPending}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="whatsappNumber" className="text-foreground">
                    WhatsApp Number
                  </Label>
                  <Input
                    id="whatsappNumber"
                    name="whatsappNumber"
                    type="tel"
                    required
                    value={formData.whatsappNumber}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="bg-background/50 border-neon-purple/30 focus:border-neon-purple focus:shadow-neon-glow transition-all duration-500"
                    disabled={submitRankSubmission.isPending}
                  />
                </div>

                <Button
                  type="submit"
                  disabled={submitRankSubmission.isPending}
                  className="w-full bg-gradient-to-r from-neon-purple to-neon-blue hover:from-neon-purple/80 hover:to-neon-blue/80 text-white font-bold py-6 rounded-lg shadow-neon-purple-lg hover:shadow-neon-purple-xl transition-all duration-700 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none group relative overflow-hidden"
                >
                  {submitRankSubmission.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <span className="relative z-10">Submit Purchase Request</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
