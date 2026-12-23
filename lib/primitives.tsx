import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NCSAnimations } from './animations';
import { 
  NCSErrorBoundaryProps, 
  NCSBadgeProps, 
  NCSAlertProps, 
  NCSProgressBarProps, 
  NCSEmptyStateProps 
} from './types';

// --- Error Boundary ---
export class NCSErrorBoundary extends React.Component<NCSErrorBoundaryProps, { hasError: boolean; error: any }> {
  constructor(props: NCSErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }

  componentDidCatch(error: any, info: any) {
    console.error(`[NCS UI Error] Caught error in component ${this.props.id || 'unknown'}:`, error, info);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback !== undefined ? (
        this.props.fallback
      ) : (
        <div className="bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl m-1 text-xs text-rose-500 font-mono break-words z-[9999] pointer-events-auto">
          <div className="font-bold tracking-tight mb-1">[NCS UI Error] {this.props.id || 'Component crashed'}</div>
          {this.state.error?.message && (
            <div className="text-[10px] opacity-80">{this.state.error.message}</div>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}

// --- Spinner / Loading ---
export interface NCSSpinnerProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
  label?: React.ReactNode;
}

export const NCSSpinner: React.FC<NCSSpinnerProps> = ({ size = 'md', className = '', label }) => {
  const sizeMap = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-8 h-8'
  };

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <svg 
        className={`animate-spin text-current ${sizeMap[size]}`} 
        xmlns="http://www.w3.org/2000/svg" 
        fill="none" 
        viewBox="0 0 24 24"
      >
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      {label && <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">{label}</span>}
    </div>
  );
};

// --- Badge ---
export const NCSBadge: React.FC<NCSBadgeProps> = ({ 
  children, 
  variant = 'default', 
  size = 'sm', 
  dot = false, 
  className = '' 
}) => {
  const variantStyles = {
    default: 'text-slate-600 dark:text-slate-300 border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-900',
    primary: 'text-sky-600 dark:text-sky-400 border-sky-200 dark:border-sky-900/40 bg-sky-50 dark:bg-sky-950/20',
    success: 'text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/40 bg-emerald-50 dark:bg-emerald-950/20',
    warning: 'text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900/40 bg-amber-50 dark:bg-amber-950/20',
    danger: 'text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-900/40 bg-rose-50 dark:bg-rose-950/20',
    neutral: 'text-slate-500 dark:text-slate-400 border-transparent bg-transparent',
    info: 'text-sky-500 dark:text-sky-300 border-slate-200 dark:border-neutral-800 bg-transparent'
  };

  const dotColors = {
    default: 'bg-slate-400',
    primary: 'bg-sky-500',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-rose-500',
    neutral: 'bg-slate-400',
    info: 'bg-sky-400'
  };

  const sizeStyles = {
    xs: 'px-1.5 py-0.5 text-[9px]',
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs'
  };

  return (
    <span className={`inline-flex items-center gap-1.5 font-bold uppercase tracking-wider rounded-md border ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColors[variant]}`} />}
      {children}
    </span>
  );
};

// --- Divider ---
export interface NCSDividerProps {
  label?: React.ReactNode;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

export const NCSDivider: React.FC<NCSDividerProps> = ({ 
  label, 
  orientation = 'horizontal', 
  className = '' 
}) => {
  if (orientation === 'vertical') {
    return <div className={`inline-block w-[1px] h-4 bg-slate-200 dark:bg-neutral-800 mx-2 align-middle ${className}`} />;
  }

  if (label) {
    return (
      <div className={`flex items-center gap-3 my-4 ${className}`}>
        <div className="flex-1 h-[1px] bg-slate-200 dark:bg-neutral-800" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 shrink-0">
          {label}
        </span>
        <div className="flex-1 h-[1px] bg-slate-200 dark:bg-neutral-800" />
      </div>
    );
  }

  return <hr className={`border-0 border-t border-slate-200 dark:border-neutral-800 my-4 ${className}`} />;
};

// --- Empty State ---
export const NCSEmptyState: React.FC<NCSEmptyStateProps> = ({ 
  title, 
  description, 
  icon, 
  action, 
  className = '' 
}) => {
  return (
    <div className={`flex flex-col items-center justify-center p-8 text-center rounded-2xl border border-dashed border-slate-200 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/30 ${className}`}>
      {icon && (
        <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-neutral-800 text-slate-400 flex items-center justify-center mb-4">
          {icon}
        </div>
      )}
      <h4 className="text-sm font-black text-slate-700 dark:text-slate-200 uppercase tracking-tight mb-1">
        {title}
      </h4>
      {description && (
        <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs mb-4">
          {description}
        </p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
};

// --- Alert / Notice ---
export const NCSAlert: React.FC<NCSAlertProps> = ({ 
  title, 
  children, 
  variant = 'info', 
  onClose, 
  className = '' 
}) => {
  const variantStyles = {
    info: 'border-sky-500/30 bg-sky-50 dark:bg-sky-950/20 text-sky-900 dark:text-sky-200',
    success: 'border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-200',
    warning: 'border-amber-500/30 bg-amber-50 dark:bg-amber-950/20 text-amber-900 dark:text-amber-200',
    danger: 'border-rose-500/30 bg-rose-50 dark:bg-rose-950/20 text-rose-900 dark:text-rose-200'
  };

  const variantIcons = {
    info: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 shrink-0 opacity-70">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
      </svg>
    ),
    success: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 shrink-0 opacity-70">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    warning: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 shrink-0 opacity-70">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        <path d="M12 9v4M12 17h.01" />
      </svg>
    ),
    danger: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 shrink-0 opacity-70">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4M12 16h.01" />
      </svg>
    )
  };

  return (
    <motion.div 
      variants={NCSAnimations.slideRightItem}
      initial="hidden"
      animate="show"
      className={`p-5 rounded-2xl border-2 flex items-start gap-4 text-xs font-bold transition-all ${variantStyles[variant]} ${className}`}
    >
      {variantIcons[variant]}
      <div className="flex-1 flex flex-col gap-1 min-w-0">
        {title && <div className="font-black uppercase tracking-widest text-[9px] opacity-50 mb-0.5">{title}</div>}
        <div className="leading-relaxed break-words">{children}</div>
      </div>
      {onClose && (
        <button 
          onClick={onClose}
          className="text-current opacity-30 hover:opacity-100 transition-all p-1 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg -mr-1 -mt-1"
          aria-label="Close"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-4 h-4">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </motion.div>
  );
};

// --- Progress Bar ---
export const NCSProgressBar: React.FC<NCSProgressBarProps> = ({ 
  value, 
  max = 100, 
  label, 
  showPercentage = false, 
  variant = 'primary',
  animation = 'smooth',
  striped = false,
  indeterminate = false,
  steps = 5,
  className = '' 
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const variantColors = {
    primary: 'bg-sky-500',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-rose-500'
  };

  const fillTransition =
    animation === 'spring'
      ? ({ type: 'spring', stiffness: 220, damping: 22 } as const)
      : ({ duration: 0.35, ease: 'easeOut' } as const);

  return (
    <div className={`w-full space-y-1.5 ${className}`}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300">
          <span>{label}</span>
          {showPercentage && !indeterminate && (
            <span className="font-mono tabular-nums text-[10px] text-slate-400">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}

      {animation === 'stepped' ? (
        <div className="w-full grid gap-1.5" style={{ gridTemplateColumns: `repeat(${steps}, minmax(0, 1fr))` }}>
          {Array.from({ length: steps }, (_, idx) => {
            const threshold = ((idx + 1) / steps) * 100;
            const prevThreshold = (idx / steps) * 100;
            const active = percentage >= threshold;
            const partial = !active && percentage > prevThreshold;
            const segmentFill = active
              ? 100
              : partial
                ? ((percentage - prevThreshold) / (100 / steps)) * 100
                : 0;
            return (
              <div
                key={idx}
                className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden"
              >
                <motion.div
                  className={`h-full ${variantColors[variant]}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${segmentFill}%` }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24, delay: idx * 0.03 }}
                />
              </div>
            );
          })}
        </div>
      ) : (
        <div className="w-full h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden relative">
          {indeterminate ? (
            <motion.div
              className={`h-full w-2/5 rounded-full ${variantColors[variant]}`}
              initial={{ x: '-100%' }}
              animate={{ x: '350%' }}
              transition={{ repeat: Infinity, duration: 1.25, ease: 'easeInOut' }}
            />
          ) : (
            <motion.div 
              className={`h-full relative overflow-hidden ${variantColors[variant]}`}
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={fillTransition}
            >
              {striped && (
                <motion.div
                  className="absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(45deg, #ffffff 0px, #ffffff 6px, transparent 6px, transparent 12px)',
                    backgroundSize: '17px 17px',
                  }}
                  animate={{ backgroundPositionX: ['0px', '17px'] }}
                  transition={{ repeat: Infinity, duration: 0.7, ease: 'linear' }}
                />
              )}
              {animation === 'pulse' && (
                <motion.div
                  className="absolute inset-y-0 w-10 bg-white/35"
                  initial={{ x: '-120%' }}
                  animate={{ x: '450%' }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                />
              )}
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};

// --- Tooltip ---
export interface NCSTooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

export const NCSTooltip: React.FC<NCSTooltipProps> = ({ 
  content, 
  children, 
  position = 'top', 
  className = '' 
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const positionStyles = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2'
  };

  return (
    <div 
      className="relative inline-flex"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
    >
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={`absolute z-[500] whitespace-nowrap px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-slate-900 dark:bg-neutral-800 text-white rounded-lg shadow-lg pointer-events-none border border-slate-700/50 ${positionStyles[position]} ${className}`}
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

