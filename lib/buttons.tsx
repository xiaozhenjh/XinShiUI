import React, { useState } from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { NCSButtonProps, NCSIconButtonProps } from './types';
import { NCSSpinner } from './primitives';
import { NCSIconTriggerProvider } from './icons';

// --- NCSButton ---
export const NCSButton: React.FC<NCSButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  isLoading = false, 
  icon,
  className = '', 
  disabled,
  onClick,
  ...props 
}) => {
  const [clickCount, setClickCount] = useState(0);

  const baseStyles = 'inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 select-none active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 hover:shadow-md cursor-pointer';

  const variants = {
    primary: 'bg-sky-500 hover:bg-sky-600 text-white shadow-sky-500/10',
    secondary: 'bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 text-slate-700 dark:text-slate-200',
    danger: 'bg-rose-500 hover:bg-rose-600 text-white shadow-rose-500/10',
    ghost: 'bg-transparent hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-600 dark:text-slate-400 hover:shadow-none',
    outline: 'bg-transparent border border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-900 text-slate-700 dark:text-slate-200'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-8 py-4 text-base gap-3',
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled && !isLoading) {
      setClickCount((c) => c + 1);
    }
    onClick?.(e);
  };

  return (
    <NCSIconTriggerProvider trigger={clickCount}>
      <motion.button 
        whileTap={disabled || isLoading ? {} : { scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 450, damping: 24 }}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        disabled={isLoading || disabled}
        onClick={handleClick}
        {...(props as HTMLMotionProps<'button'>)}
      >
        {isLoading ? (
          <NCSSpinner size={size === 'lg' ? 'md' : 'xs'} />
        ) : icon ? (
          <span className="shrink-0 inline-flex items-center">{icon}</span>
        ) : null}
        {children}
      </motion.button>
    </NCSIconTriggerProvider>
  );
};

// --- NCSIconButton ---
export const NCSIconButton: React.FC<NCSIconButtonProps> = ({ 
  children, 
  variant = 'default', 
  size = 'md', 
  tooltip,
  rounded = true,
  className = '', 
  disabled,
  onClick,
  ...props 
}) => {
  const [clickCount, setClickCount] = useState(0);

  const baseStyles = 'inline-flex items-center justify-center transition-all duration-150 select-none active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 shrink-0 cursor-pointer';

  const variants = {
    default: 'bg-slate-100 dark:bg-neutral-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-neutral-800',
    primary: 'bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-sky-400 hover:bg-sky-500 hover:text-white',
    secondary: 'bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-neutral-700',
    danger: 'bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 hover:bg-rose-500 hover:text-white',
    ghost: 'bg-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-neutral-900'
  };

  const sizes = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-9 h-9 text-sm',
    lg: 'w-11 h-11 text-base'
  };

  const shape = rounded ? 'rounded-full' : 'rounded-xl';

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled) {
      setClickCount((c) => c + 1);
    }
    onClick?.(e);
  };

  return (
    <NCSIconTriggerProvider trigger={clickCount}>
      <motion.button
        whileTap={disabled ? {} : { scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 450, damping: 24 }}
        title={tooltip}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${shape} ${className}`}
        disabled={disabled}
        onClick={handleClick}
        {...(props as HTMLMotionProps<'button'>)}
      >
        {children}
      </motion.button>
    </NCSIconTriggerProvider>
  );
};
