import { useState } from "react";
import { Phone, PhoneOff, Sparkles, ArrowRight, Shield, ShieldCheck, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { StatusIndicator } from "@/components/StatusIndicator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import taraLogo from "@/assets/tara-logo.png";
import taraIcon from "@/assets/tara-icon.png";
import { FeatureCard } from "@/components/FeatureCard";
import { useVapi } from "@/hooks/useVapi";
import { SessionView } from "@/components/SessionView";

export default function Landing() {
  const { status, isConnected, isSpeaking, isMuted, transcript, start, stop, toggleMute } = useVapi();
  const [showJoinDialog, setShowJoinDialog] = useState(false);
  const [showConsentDialog, setShowConsentDialog] = useState(false);
  const [showSession, setShowSession] = useState(false);
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("employee");
  const [sessionCode, setSessionCode] = useState("");

  const handleConnect = () => {
    if (isConnected) {
      stop();
      setShowSession(false);
    } else {
      setShowJoinDialog(true);
    }
  };

  const handleEnterSession = () => {
    if (!fullName.trim() || !sessionCode.trim()) return;
    setShowJoinDialog(false);
    setShowConsentDialog(true);
  };

  const handleConsent = async () => {
    setShowConsentDialog(false);
    setShowSession(true);
    await start();
  };

  const handleDeclineConsent = () => {
    setShowConsentDialog(false);
  };

  const handleEndSession = () => {
    stop();
    setShowSession(false);
  };

  const getStatusType = () => {
    if (status === 'connecting') return 'connecting';
    if (isConnected) return 'active';
    if (status === 'error') return 'error';
    return 'ready';
  };

  const getStatusLabel = () => {
    switch (status) {
      case 'connecting': return 'Connecting to Tara...';
      case 'connected': return 'Connected - Listening';
      case 'speaking': return 'Tara is speaking...';
      case 'listening': return 'Listening...';
      case 'error': return 'Connection error';
      default: return 'Voice assistant ready';
    }
  };

  // Show session view if active
  if (showSession) {
    return (
      <SessionView
        userName={fullName}
        userRole={role}
        sessionCode={sessionCode}
        transcript={transcript}
        isSpeaking={isSpeaking}
        isMuted={isMuted}
        onEndCall={handleEndSession}
        onToggleMute={toggleMute}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Main Card */}
          <div className="bg-card rounded-2xl shadow-elevated p-8 text-center animate-fade-in">
            <div className="flex justify-center mb-6">
              <img src={taraLogo} alt="Tara Logo" className="h-24 w-auto" />
            </div>
            
            <h1 className="text-2xl font-bold text-card-foreground mb-2">TARA</h1>
            <p className="text-muted-foreground mb-8">
              Your HR performance review voice assistant
            </p>
            
            <Button
              variant={isConnected ? "destructive" : "hero"}
              size="xl"
              className="w-full"
              onClick={handleConnect}
              disabled={status === 'connecting'}
            >
              {isConnected ? (
                <>
                  <PhoneOff className="w-5 h-5" />
                  End Call
                </>
              ) : (
                <>
                  <Phone className="w-5 h-5" />
                  {status === 'connecting' ? "Connecting..." : "Connect with Tara"}
                </>
              )}
            </Button>
            
            <div className="mt-6">
              <StatusIndicator 
                status={getStatusType()} 
                label={getStatusLabel()}
                className="justify-center"
              />
            </div>

            {isSpeaking && (
              <div className="mt-4 flex justify-center">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-1 bg-primary rounded-full animate-pulse"
                      style={{
                        height: `${Math.random() * 16 + 8}px`,
                        animationDelay: `${i * 0.1}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Feature Card */}
          <div className="mt-6 animate-fade-in" style={{ animationDelay: "150ms" }}>
            <FeatureCard
              icon={Sparkles}
              title="Performance reviews made simple"
              features={[
                "Natural conversation",
                "Instant insights",
                "Personalized feedback",
              ]}
            />
          </div>
        </div>
      </main>

      {/* Join Session Dialog */}
      <Dialog open={showJoinDialog} onOpenChange={setShowJoinDialog}>
        <DialogContent className="sm:max-w-md bg-gradient-to-br from-[hsl(var(--background))] to-[hsl(200_30%_95%)] border-none shadow-2xl">
          <div className="flex flex-col items-center text-center">
            {/* Logo */}
            <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-4 shadow-lg">
              <img src={taraIcon} alt="Tara" className="w-10 h-10 object-contain" />
            </div>
            
            <DialogHeader className="space-y-2">
              <DialogTitle className="text-2xl font-bold text-foreground">
                Tara Voice Assistant
              </DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Simultaneous three-way performance reviews with real-time bias detection and insights.
              </DialogDescription>
            </DialogHeader>
          </div>

          {/* Form */}
          <div className="bg-card rounded-xl p-6 mt-4 shadow-md">
            <h3 className="font-semibold text-foreground mb-1">Join Session</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Enter your details to join the review room.
            </p>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  placeholder="Alex Chen"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Your Role</Label>
                <Select value={role} onValueChange={setRole}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="employee">Employee (Reviewee)</SelectItem>
                    <SelectItem value="manager">Manager (Reviewer)</SelectItem>
                    <SelectItem value="hr">HR / Observer</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="sessionCode">Session Code</Label>
                <Input
                  id="sessionCode"
                  placeholder="TR-8829"
                  value={sessionCode}
                  onChange={(e) => setSessionCode(e.target.value.toUpperCase())}
                  className="uppercase"
                />
              </div>

              <Button
                variant="hero"
                size="lg"
                className="w-full mt-2"
                onClick={handleEnterSession}
                disabled={!fullName.trim() || !sessionCode.trim()}
              >
                Enter Session
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
              <Shield className="w-3 h-3" />
              <span>Secure, private, and encrypted session</span>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Consent Dialog */}
      <Dialog open={showConsentDialog} onOpenChange={setShowConsentDialog}>
        <DialogContent className="sm:max-w-lg bg-card border-none shadow-2xl">
          <div className="flex flex-col items-center text-center pt-4">
            {/* Shield Icon */}
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <ShieldCheck className="w-8 h-8 text-primary" />
            </div>
            
            <DialogHeader className="space-y-3">
              <DialogTitle className="text-2xl font-bold text-foreground">
                Session Consent Required
              </DialogTitle>
              <DialogDescription className="text-muted-foreground text-base leading-relaxed">
                To proceed with this performance review, all participants must consent to audio recording and processing for the purpose of generating transcripts and bias analysis.
              </DialogDescription>
            </DialogHeader>
          </div>

          {/* Data Privacy Section */}
          <div className="bg-secondary/50 rounded-xl p-5 mt-4">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <h4 className="font-semibold text-foreground">Data Privacy & Retention</h4>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground ml-7">
              <li className="list-disc">Audio is retained for 30 days for dispute resolution.</li>
              <li className="list-disc">Transcripts are anonymized for training after 90 days.</li>
              <li className="list-disc">You may revoke consent at any time during the session.</li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-6">
            <Button
              variant="outline"
              size="lg"
              className="flex-1"
              onClick={handleDeclineConsent}
            >
              I do not consent
            </Button>
            <Button
              variant="hero"
              size="lg"
              className="flex-1"
              onClick={handleConsent}
            >
              I Consent & Start
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}