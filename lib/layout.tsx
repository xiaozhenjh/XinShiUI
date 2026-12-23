import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NCSCardProps, NCSHeaderProps, NCSAccordionProps, NCSAnimatedPanelProps } from './types';
import { NCSAnimations } from './animations';

// --- Card ---
export const NCSCard: React.FC<NCSCardProps> = ({ 
  children, 
  title, 
  subtitle,
  className = '', 
  footer,
  headerAction,
  onClick
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring' as any, stiffness: 300, damping: 30 }}
      onClick={onClick}
      className={`bg-white dark:bg-neutral-900 border border-slate-200/80 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-sm ${onClick ? 'cursor-pointer hover:border-slate-300 dark:hover:border-neutral-700 transition-colors' : ''} ${className}`}
    >
      {(title || headerAction) && (
        <div className="px-5 py-3.5 border-b border-slate-100 dark:border-neutral-800 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-tight">
              {title}
            </h3>
            {subtitle && (
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
          {headerAction && <div className="shrink-0">{headerAction}</div>}
        </div>
      )}
      <div className="p-5">
        {children}
      </div>
      {footer && (
        <div className="px-5 py-3 bg-slate-50 dark:bg-neutral-950/50 border-t border-slate-100 dark:border-neutral-800">
          {footer}
        </div>
      )}
    </motion.div>
  );
};

// --- Header ---
export const NCSHeader: React.FC<NCSHeaderProps> = ({ 
  title, 
  subtitle, 
  onBack, 
  center = false,
  actions,
  className = ''
}) => {
  return (
    <div className={`flex items-center gap-4 ${center ? 'justify-center text-center' : 'justify-between'} ${className}`}>
      <div className="flex items-center gap-3 min-w-0">
        {onBack && (
          <button 
            type="button"
            onClick={onBack}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-100 dark:bg-neutral-900 text-slate-500 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-all active:scale-95 shrink-0"
            aria-label="Go back"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
        <div className={center ? 'flex flex-col items-center' : 'min-w-0'}>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight leading-none truncate">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {actions && !center && <div className="shrink-0 flex items-center gap-2">{actions}</div>}
    </div>
  );
};

// --- Accordion / Collapse ---
export const NCSAccordion: React.FC<NCSAccordionProps> = ({
  title,
  subtitle,
  children,
  defaultExpanded = false,
  isExpanded: controlledExpanded,
  onToggle,
  badge,
  className = ''
}) => {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const isExpanded = controlledExpanded !== undefined ? controlledExpanded : internalExpanded;

  const handleToggle = () => {
    const next = !isExpanded;
    if (controlledExpanded === undefined) {
      setInternalExpanded(next);
    }
    if (onToggle) {
      onToggle(next);
    }
  };

  return (
    <div className={`border border-slate-200/80 dark:border-neutral-800 rounded-xl overflow-hidden bg-white dark:bg-neutral-900 ${className}`}>
      <button
        type="button"
        onClick={handleToggle}
        className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-colors"
      >
        <div className="min-w-0 flex items-center gap-2">
          <div>
            <div className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-tight">
              {title}
            </div>
            {subtitle && (
              <div className="text-[10px] text-slate-400 mt-0.5">{subtitle}</div>
            )}
          </div>
          {badge && <span className="shrink-0">{badge}</span>}
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-slate-400 shrink-0"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-100 dark:border-neutral-800/80"
          >
            <div className="p-4 bg-slate-50/50 dark:bg-neutral-950/40">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Animated Panel ---
export const NCSAnimatedPanel: React.FC<NCSAnimatedPanelProps> = ({ 
  children, 
  isOpen, 
  className = '', 
  onPointerDown 
}) => {
  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          layout
          initial="hidden"
          animate="show"
          exit="exit"
          variants={NCSAnimations.panel}
          transition={{ 
            layout: { duration: 0.3, type: 'spring' as any, stiffness: 300, damping: 30 }
          }}
          onPointerDown={onPointerDown}
          className={className}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

