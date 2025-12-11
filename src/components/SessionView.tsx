import { useState, useEffect } from "react";
import { PhoneOff, Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SessionParticipants } from "./SessionParticipants";
import { SessionTranscript } from "./SessionTranscript";
import { OKRPanel } from "./OKRPanel";

interface SessionViewProps {
  userName: string;
  userRole: string;
  sessionCode: string;
  transcript: string[];
  isSpeaking: boolean;
  isMuted: boolean;
  onEndCall: () => void;
  onToggleMute: () => void;
}

interface OKR {
  id: string;
  title: string;
  description: string;
  employeeRating: number;
  managerRating: number;
  evidence: string;
  flagged: boolean;
}

interface TranscriptEntry {
  id: string;
  speaker: string;
  role: string;
  text: string;
  timestamp: Date;
}

// Sample OKRs
const initialOKRs: OKR[] = [
  {
    id: '1',
    title: 'Increase Q3 Revenue',
    description: 'Achieve $500k in new ARR through outbound sales.',
    employeeRating: 0,
    managerRating: 0,
    evidence: '',
    flagged: false,
  },
  {
    id: '2',
    title: 'Team Enablement',
    description: 'Create and deliver 3 training sessions for new hires.',
    employeeRating: 0,
    managerRating: 0,
    evidence: '',
    flagged: false,
  },
  {
    id: '3',
    title: 'Customer Retention',
    description: 'Maintain 95% customer retention rate for existing accounts.',
    employeeRating: 0,
    managerRating: 0,
    evidence: '',
    flagged: false,
  },
  {
    id: '4',
    title: 'Process Improvement',
    description: 'Reduce average deal cycle time by 20%.',
    employeeRating: 0,
    managerRating: 0,
    evidence: '',
    flagged: false,
  },
];

export function SessionView({
  userName,
  userRole,
  sessionCode,
  transcript,
  isSpeaking,
  isMuted,
  onEndCall,
  onToggleMute,
}: SessionViewProps) {
  const [okrs, setOkrs] = useState<OKR[]>(initialOKRs);
  const [currentOKRIndex, setCurrentOKRIndex] = useState(0);
  const [transcriptEntries, setTranscriptEntries] = useState<TranscriptEntry[]>([]);
  const [taraMessage, setTaraMessage] = useState("Session started. Let's begin reviewing your OKRs.");

  // Convert transcript strings to entries
  useEffect(() => {
    const entries: TranscriptEntry[] = transcript.map((text, index) => {
      const [role, ...contentParts] = text.split(': ');
      const content = contentParts.join(': ');
      const isAssistant = role.toLowerCase() === 'assistant';
      
      return {
        id: `entry-${index}`,
        speaker: isAssistant ? 'Tara AI' : userName,
        role: isAssistant ? 'assistant' : userRole,
        text: content || text,
        timestamp: new Date(),
      };
    });
    setTranscriptEntries(entries);

    // Update Tara's message with latest assistant message
    const lastAssistantMessage = [...entries].reverse().find(e => e.role === 'assistant');
    if (lastAssistantMessage) {
      setTaraMessage(lastAssistantMessage.text);
    }

    // Simple OKR detection based on keywords in transcript
    const fullText = transcript.join(' ').toLowerCase();
    if (fullText.includes('revenue') || fullText.includes('sales') || fullText.includes('arr')) {
      setCurrentOKRIndex(0);
    } else if (fullText.includes('team') || fullText.includes('training') || fullText.includes('enablement')) {
      setCurrentOKRIndex(1);
    } else if (fullText.includes('retention') || fullText.includes('customer')) {
      setCurrentOKRIndex(2);
    } else if (fullText.includes('process') || fullText.includes('cycle') || fullText.includes('improvement')) {
      setCurrentOKRIndex(3);
    }
  }, [transcript, userName, userRole]);

  const handleUpdateOKR = (id: string, updates: Partial<OKR>) => {
    setOkrs(prev => prev.map(okr => 
      okr.id === id ? { ...okr, ...updates } : okr
    ));
  };

  const participants = [
    {
      id: '1',
      name: userName,
      role: userRole.charAt(0).toUpperCase() + userRole.slice(1),
      isYou: true,
      avatarColor: '#4F46E5',
    },
    {
      id: '2',
      name: 'Tara AI',
      role: 'HR',
      isYou: false,
      avatarColor: '#7C3AED',
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header with controls */}
      <header className="bg-card border-b px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="font-semibold text-foreground">Performance Review Session</h1>
            <span className="text-sm text-muted-foreground font-mono">{sessionCode}</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onToggleMute}
              className={isMuted ? 'text-destructive' : ''}
            >
              {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={onEndCall}
            >
              <PhoneOff className="w-4 h-4 mr-2" />
              End Session
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6">
        <div className="max-w-7xl mx-auto h-[calc(100vh-120px)]">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-full">
            {/* Left - Participants */}
            <div className="lg:col-span-1">
              <SessionParticipants 
                participants={participants} 
                taraMessage={taraMessage}
              />
            </div>

            {/* Center - Transcript */}
            <div className="lg:col-span-2 h-full">
              <SessionTranscript entries={transcriptEntries} />
            </div>

            {/* Right - OKRs */}
            <div className="lg:col-span-1 h-full overflow-hidden">
              <OKRPanel
                okrs={okrs}
                currentOKRIndex={currentOKRIndex}
                onUpdateOKR={handleUpdateOKR}
                userRole={userRole}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Speaking indicator */}
      {isSpeaking && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-1 bg-primary-foreground rounded-full animate-pulse"
                style={{
                  height: `${Math.random() * 12 + 6}px`,
                  animationDelay: `${i * 0.1}s`,
                }}
              />
            ))}
          </div>
          <span className="text-sm font-medium">Tara is speaking...</span>
        </div>
      )}
    </div>
  );
}
