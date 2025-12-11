import { useRef, useEffect } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface TranscriptEntry {
  id: string;
  speaker: string;
  role: string;
  text: string;
  timestamp: Date;
}

interface SessionTranscriptProps {
  entries: TranscriptEntry[];
}

export function SessionTranscript({ entries }: SessionTranscriptProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  const getRoleColor = (role: string) => {
    switch (role.toLowerCase()) {
      case 'assistant':
        return 'text-primary';
      case 'employee':
        return 'text-emerald-600';
      case 'manager':
        return 'text-blue-600';
      case 'hr':
        return 'text-amber-600';
      default:
        return 'text-foreground';
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="bg-card rounded-xl border h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Live Transcript</h3>
        <span className="text-xs bg-secondary px-2 py-1 rounded-full text-muted-foreground">
          {entries.length} entries
        </span>
      </div>

      {/* Transcript Content */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        {entries.length === 0 ? (
          <div className="flex items-center justify-center h-full text-muted-foreground italic">
            Waiting for conversation to start...
          </div>
        ) : (
          <div className="space-y-4">
            {entries.map((entry) => (
              <div key={entry.id} className="group">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`font-semibold text-sm ${getRoleColor(entry.role)}`}>
                    {entry.speaker}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {formatTime(entry.timestamp)}
                  </span>
                </div>
                <p className="text-sm text-foreground leading-relaxed pl-0">
                  {entry.text}
                </p>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
