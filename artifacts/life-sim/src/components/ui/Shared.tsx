import React from 'react';

export const ProgressBar = ({ 
  value, 
  max = 100, 
  colorClass 
}: { 
  value: number; 
  max?: number; 
  colorClass: string; 
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  
  return (
    <div className="h-4 w-full bg-black/40 rounded-full overflow-hidden border border-white/5 relative">
      <div 
        className={`h-full ${colorClass} transition-all duration-1000 ease-out`}
        style={{ width: `${percentage}%` }}
      />
      <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white drop-shadow-md">
        {Math.round(percentage)}%
      </div>
    </div>
  );
};

export const Card = ({ children, className = '', onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) => {
  return (
    <div 
      onClick={onClick}
      className={`bg-card/80 backdrop-blur-md border border-card-border p-4 rounded-2xl shadow-lg ${onClick ? 'cursor-pointer active:scale-[0.98] transition-transform' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

export const ActionButton = ({ 
  icon, 
  label, 
  onClick, 
  disabled = false,
  variant = 'primary'
}: { 
  icon?: string; 
  label: string; 
  onClick: () => void; 
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
}) => {
  const baseStyle = "flex items-center justify-center gap-2 p-4 rounded-xl font-bold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none disabled:scale-100";
  const variants = {
    primary: "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_20px_rgba(168,85,247,0.6)]",
    secondary: "bg-secondary text-secondary-foreground border border-secondary-border",
    danger: "bg-destructive text-destructive-foreground"
  };

  return (
    <button onClick={onClick} disabled={disabled} className={`${baseStyle} ${variants[variant]}`}>
      {icon && <span className="text-xl">{icon}</span>}
      <span>{label}</span>
    </button>
  );
};

export const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-popover border border-popover-border w-full max-w-md rounded-3xl p-6 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-display font-bold">{title}</h2>
          <button onClick={onClose} className="p-2 bg-secondary rounded-full text-muted-foreground hover:text-white">
            ✕
          </button>
        </div>
        <div className="space-y-4 max-h-[70vh] overflow-y-auto custom-scrollbar pr-2">
          {children}
        </div>
      </div>
    </div>
  );
};
