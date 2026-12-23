import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, PanInfo } from 'motion/react';
import { NCSModalProps, NCSConfirmDialogProps, NCSTabsProps, NCSTab } from './types';
import { NCSAnimations } from './animations';
import { NCSButton } from './buttons';
import { NCSHeader } from './layout';

// --- Modal ---
export const NCSModal: React.FC<NCSModalProps> = ({ 
  isOpen, 
  onClose, 
  children, 
  className = '', 
  overlayClassName = '',
  fullScreenOnMobile = true,
  closeOnEsc = true
}) => {
  useEffect(() => {
    if (!closeOnEsc) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, closeOnEsc]);

  if (!isOpen) return null;

  return (
    <motion.div 
      variants={NCSAnimations.modalOverlay}
      initial="hidden"
      animate="show"
      exit="exit"
      className={`fixed inset-0 z-[350] flex items-center justify-center bg-black/40 backdrop-blur-sm p-0 sm:p-6 ${overlayClassName}`} 
      onClick={onClose}
    >
      <motion.div 
        variants={NCSAnimations.modalContent}
        initial="hidden"
        animate="show"
        exit="exit"
        className={`bg-white dark:bg-neutral-950 shadow-2xl overflow-hidden flex flex-col max-h-full transition-all duration-300 ${
          fullScreenOnMobile 
            ? 'max-sm:w-full max-sm:h-full sm:rounded-3xl sm:border border-slate-200 dark:border-neutral-900 safe-modal-padding' 
            : 'w-[90vw] max-w-lg rounded-2xl border border-slate-200 dark:border-neutral-900'
        } ${className}`}
        onClick={e => e.stopPropagation()}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

// --- Confirm Dialog ---
export const NCSConfirmDialog: React.FC<NCSConfirmDialogProps> = ({ 
  isOpen, 
  title, 
  description, 
  onConfirm, 
  onCancel, 
  confirmText = '确认', 
  cancelText = '取消',
  variant = 'danger',
  isLoading = false
}) => {
  return (
    <NCSModal 
      isOpen={isOpen} 
      onClose={onCancel || onConfirm} 
      className="max-w-sm w-full p-6 sm:p-8 text-center"
      fullScreenOnMobile={false}
    >
      <div className="mb-6">
        <NCSHeader title={title} center />
      </div>
      <div className="text-slate-600 dark:text-slate-400 mb-8 text-xs sm:text-sm leading-relaxed px-2">
        {description}
      </div>
      <motion.div 
        variants={NCSAnimations.fastStaggerContainer} 
        initial="hidden" 
        animate="show" 
        className="flex flex-col gap-3"
      >
        <motion.div variants={NCSAnimations.slideRightItem} className="w-full">
          <NCSButton 
            variant={variant} 
            onClick={onConfirm} 
            isLoading={isLoading}
            className="w-full py-4 rounded-xl text-sm"
          >
            {confirmText}
          </NCSButton>
        </motion.div>
        
        {onCancel && (
          <motion.div variants={NCSAnimations.slideRightItem} className="w-full">
            <NCSButton 
              variant="secondary" 
              onClick={onCancel} 
              disabled={isLoading}
              className="w-full py-4 rounded-xl text-sm"
            >
              {cancelText}
            </NCSButton>
          </motion.div>
        )}
      </motion.div>
    </NCSModal>
  );
};

// --- Tabs ---
export const NCSTabs: React.FC<NCSTabsProps> = ({ 
  tabs, 
  activeTab, 
  onChange, 
  className = '', 
  headerContent, 
  subHeader, 
  compact = false 
}) => {
  const activeIndex = tabs.findIndex(t => t.id === activeTab);
  const [state, setState] = useState({ index: activeIndex, dir: 0 });

  if (activeIndex !== state.index) {
    setState({
      index: activeIndex,
      dir: activeIndex > state.index ? 1 : -1
    });
  }

  const direction = state.dir;
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = headerRef.current;
    if (!container) return;
    const activeButton = container.children[activeIndex] as HTMLElement | undefined;
    if (activeButton) {
      const targetLeft =
        activeButton.offsetLeft - container.clientWidth / 2 + activeButton.clientWidth / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [activeIndex]);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (activeIndex < tabs.length - 1) onChange(tabs[activeIndex + 1].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (activeIndex > 0) onChange(tabs[activeIndex - 1].id);
    }
  };

  const handleDragEnd = (_e: any, info: PanInfo) => {
    const threshold = 50;
    const velocityThreshold = 500;
    
    if (info.offset.x < -threshold || info.velocity.x < -velocityThreshold) {
      if (activeIndex < tabs.length - 1) {
        onChange(tabs[activeIndex + 1].id);
      }
    } else if (info.offset.x > threshold || info.velocity.x > velocityThreshold) {
      if (activeIndex > 0) {
        onChange(tabs[activeIndex - 1].id);
      }
    }
  };

  const activeTabObj = tabs[activeIndex] || tabs[0];

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '100%' : dir < 0 ? '-100%' : 0,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      x: dir > 0 ? '-100%' : dir < 0 ? '100%' : 0,
      opacity: 0
    })
  };

  return (
    <div className={`flex flex-col flex-auto min-h-0 focus:outline-none ${className}`} onKeyDown={handleKeyDown} tabIndex={0}>
      <div ref={headerRef} className={`flex border-b border-slate-200/80 dark:border-neutral-900 ${compact ? 'px-2' : 'px-6'} overflow-x-auto no-scrollbar shrink-0 relative z-10`}>
        {tabs.map((tab) => (
          <button 
            key={tab.id}
            type="button"
            disabled={tab.disabled}
            onClick={() => onChange(tab.id)}
            className={`px-4 ${compact ? 'py-2 text-[10px]' : 'py-3.5 text-xs'} font-black uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === tab.id 
                ? 'border-sky-500 text-sky-500' 
                : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
            } ${tab.disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
          >
            <span>{tab.label}</span>
            {tab.badge && <span className="shrink-0">{tab.badge}</span>}
          </button>
        ))}
        {headerContent}
      </div>
      {subHeader}
      <div className="flex-auto min-h-0 relative overflow-hidden flex flex-col">
        <div ref={contentRef} className="w-full h-full overflow-y-auto custom-scrollbar overflow-x-hidden">
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.div
              key={activeTab}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              drag="x"
              dragDirectionLock
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.1}
              onDragEnd={handleDragEnd}
              className="w-full min-h-full flex flex-col cursor-grab active:cursor-grabbing"
            >
              {activeTabObj?.content}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

