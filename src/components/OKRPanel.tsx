import { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

interface OKR {
  id: string;
  title: string;
  description: string;
  employeeRating: number;
  managerRating: number;
  evidence: string;
  flagged: boolean;
}

interface OKRPanelProps {
  okrs: OKR[];
  currentOKRIndex: number;
  onUpdateOKR: (id: string, updates: Partial<OKR>) => void;
  userRole: string;
}

export function OKRPanel({ okrs, currentOKRIndex, onUpdateOKR, userRole }: OKRPanelProps) {
  const currentOKR = okrs[currentOKRIndex];
  
  if (!currentOKR) {
    return (
      <div className="bg-card rounded-xl border p-6 text-center text-muted-foreground">
        No OKRs to display
      </div>
    );
  }

  const isAligned = currentOKR.employeeRating > 0 && 
    currentOKR.managerRating > 0 && 
    Math.abs(currentOKR.employeeRating - currentOKR.managerRating) <= 1;

  const RatingSelector = ({ 
    value, 
    onChange, 
    label,
    disabled = false 
  }: { 
    value: number; 
    onChange: (val: number) => void; 
    label: string;
    disabled?: boolean;
  }) => (
    <div>
      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
        {label}
      </span>
      <div className="text-xs text-muted-foreground mb-1">Rating</div>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            onClick={() => !disabled && onChange(num)}
            disabled={disabled}
            className={`w-8 h-8 rounded text-sm font-medium transition-all ${
              value === num
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-4 h-full overflow-y-auto">
      {/* OKRs Header */}
      <div className="bg-card rounded-xl border">
        <div className="p-4 border-b">
          <h3 className="text-sm font-semibold text-foreground">OKRs</h3>
        </div>
        
        {/* Current OKR Card */}
        <div className="p-4">
          <div className={`rounded-xl border-l-4 ${currentOKR.flagged ? 'border-l-destructive' : 'border-l-primary'} bg-secondary/30 p-4`}>
            {/* Title and Status */}
            <div className="flex items-start justify-between gap-2 mb-2">
              <h4 className="font-semibold text-foreground text-lg leading-tight">
                {currentOKR.title}
              </h4>
              {currentOKR.employeeRating > 0 && currentOKR.managerRating > 0 && (
                <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full whitespace-nowrap ${
                  isAligned 
                    ? 'bg-primary/10 text-primary' 
                    : 'bg-destructive/10 text-destructive'
                }`}>
                  {isAligned ? (
                    <>
                      <CheckCircle2 className="w-3 h-3" />
                      Aligned
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-3 h-3" />
                      Needs Review
                    </>
                  )}
                </div>
              )}
            </div>
            
            <p className="text-sm text-muted-foreground mb-4">
              {currentOKR.description}
            </p>

            {/* Ratings */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <RatingSelector
                value={currentOKR.employeeRating}
                onChange={(val) => onUpdateOKR(currentOKR.id, { employeeRating: val })}
                label="Employee"
                disabled={userRole !== 'employee'}
              />
              <RatingSelector
                value={currentOKR.managerRating}
                onChange={(val) => onUpdateOKR(currentOKR.id, { managerRating: val })}
                label="Manager"
                disabled={userRole !== 'manager'}
              />
            </div>

            {/* Evidence & Notes */}
            <div className="mb-4">
              <span className="text-xs font-semibold text-muted-foreground mb-2 block">
                Evidence & Notes
              </span>
              <Textarea
                value={currentOKR.evidence}
                onChange={(e) => onUpdateOKR(currentOKR.id, { evidence: e.target.value })}
                placeholder="Add evidence and notes..."
                className="min-h-[80px] bg-card text-sm"
              />
            </div>

            {/* Flag Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Switch
                  checked={currentOKR.flagged}
                  onCheckedChange={(checked) => onUpdateOKR(currentOKR.id, { flagged: checked })}
                />
                <span className="text-sm text-muted-foreground">Flag for further review</span>
              </div>
            </div>
          </div>
        </div>

        {/* OKR Navigation Indicator */}
        <div className="px-4 pb-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>OKR {currentOKRIndex + 1} of {okrs.length}</span>
            <div className="flex gap-1 ml-2">
              {okrs.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2 h-2 rounded-full ${
                    idx === currentOKRIndex ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
