import { Sparkles } from "lucide-react";

interface Participant {
  id: string;
  name: string;
  role: string;
  isYou?: boolean;
  avatarColor: string;
}

interface SessionParticipantsProps {
  participants: Participant[];
  taraMessage?: string;
}

export function SessionParticipants({ participants, taraMessage }: SessionParticipantsProps) {
  const getRoleBadgeColor = (role: string) => {
    switch (role.toLowerCase()) {
      case 'employee':
        return 'bg-primary text-primary-foreground';
      case 'manager':
        return 'bg-blue-500 text-white';
      case 'hr':
        return 'bg-amber-500 text-white';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-4">
      {/* Participants Section */}
      <div className="bg-card rounded-xl border p-4">
        <h3 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wide">
          Participants
        </h3>
        <div className="space-y-3">
          {participants.map((participant) => (
            <div
              key={participant.id}
              className="flex items-center gap-3"
            >
              <div className="relative">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                  style={{ backgroundColor: participant.avatarColor }}
                >
                  {participant.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-primary border-2 border-card" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground truncate">
                    {participant.name}
                  </span>
                  {participant.isYou && (
                    <span className="text-xs text-muted-foreground">(You)</span>
                  )}
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${getRoleBadgeColor(participant.role)}`}>
                  {participant.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tara Assistant Section */}
      <div className="bg-card rounded-xl border p-4">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
            Tara Assistant
          </h3>
        </div>
        <p className="text-sm text-muted-foreground italic leading-relaxed">
          "{taraMessage || 'Session started. Please confirm consent to begin recording.'}"
        </p>
      </div>
    </div>
  );
}
