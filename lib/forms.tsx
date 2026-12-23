import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NCSChevronIcon } from './icons';
import { 
  NCSInputProps, 
  NCSToggleProps, 
  NCSCheckboxProps, 
  NCSSliderProps, 
  NCSNumberStepperProps, 
  NCSSegmentedProps,
  NCSSelectProps 
} from './types';

// --- Input ---
export const NCSInput: React.FC<NCSInputProps> = ({ 
  label, 
  description,
  error, 
  leftIcon,
  rightIcon,
  className = '', 
  disabled,
  ...props 
}) => {
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label className="block text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">
          {label}
        </label>
      )}
      {description && (
        <p className="text-[10px] text-slate-400 dark:text-slate-500 ml-1 leading-normal">
          {description}
        </p>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span className="absolute left-3 text-slate-400 pointer-events-none flex items-center justify-center">
            {leftIcon}
          </span>
        )}
        <input 
          disabled={disabled}
          className={`w-full px-4 py-2.5 bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm font-medium text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${leftIcon ? 'pl-9' : ''} ${rightIcon ? 'pr-9' : ''} ${error ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : ''} ${className}`}
          {...props}
        />
        {rightIcon && (
          <span className="absolute right-3 text-slate-400 pointer-events-none flex items-center justify-center">
            {rightIcon}
          </span>
        )}
      </div>
      {error && <p className="text-[10px] font-bold text-rose-500 ml-1">{error}</p>}
    </div>
  );
};

// --- Toggle / Switch ---
export const NCSToggle: React.FC<NCSToggleProps> = ({ 
  label, 
  enabled, 
  onChange, 
  description, 
  disabled = false,
  size = 'md',
  className = '' 
}) => {
  const isSm = size === 'sm';

  return (
    <div className={`flex items-center justify-between py-2 ${disabled ? 'opacity-50 pointer-events-none' : ''} ${className}`}>
      <div className="flex flex-col mr-3">
        <span className={`${isSm ? 'text-xs' : 'text-sm'} font-bold text-slate-700 dark:text-slate-200`}>
          {label}
        </span>
        {description && (
          <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-normal">
            {description}
          </span>
        )}
      </div>
      <motion.div 
        role="switch"
        aria-checked={enabled}
        className={`${isSm ? 'w-9 h-5' : 'w-11 h-6'} rounded-full transition-colors relative flex items-center p-1 cursor-pointer shrink-0 ${enabled ? 'bg-sky-500' : 'bg-slate-200 dark:bg-neutral-800'}`}
        onClick={() => !disabled && onChange(!enabled)}
        style={{ justifyContent: enabled ? 'flex-end' : 'flex-start' }}
      >
        <motion.div 
          layout
          transition={{ type: 'spring' as any, stiffness: 500, damping: 30 }}
          className={`${isSm ? 'w-3 h-3' : 'w-4 h-4'} bg-white rounded-full shadow-sm`}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(e, info) => {
            if (disabled) return;
            if (info.offset.x > 10 && !enabled) onChange(true);
            else if (info.offset.x < -10 && enabled) onChange(false);
          }}
        />
      </motion.div>
    </div>
  );
};

export const NCSSwitch = NCSToggle;

// --- Checkbox ---
export const NCSCheckbox: React.FC<NCSCheckboxProps> = ({ 
  label, 
  checked, 
  onChange, 
  description, 
  disabled = false,
  className = '' 
}) => {
  return (
    <label className={`flex items-start gap-3 py-1.5 cursor-pointer select-none ${disabled ? 'opacity-50 pointer-events-none' : ''} ${className}`}>
      <div 
        onClick={() => !disabled && onChange(!checked)}
        className={`w-4 h-4 mt-0.5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
          checked 
            ? 'bg-sky-500 border-sky-500 text-white' 
            : 'border-slate-300 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-900'
        }`}
      >
        {checked && (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-3 h-3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </div>
      <div className="flex flex-col">
        <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{label}</span>
        {description && <span className="text-[10px] text-slate-400 mt-0.5">{description}</span>}
      </div>
    </label>
  );
};

// --- Slider ---
export const NCSSlider: React.FC<NCSSliderProps> = ({
  label,
  description,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit,
  formatValue,
  disabled = false,
  onChange,
  className = ''
}) => {
  const numVal = typeof value === 'number' ? value : min;

  let displayValue = `${numVal}`;
  if (formatValue) {
    displayValue = formatValue(numVal);
  } else if (max <= 1) {
    displayValue = `${Math.round(numVal * 100)}%`;
  } else if (unit) {
    const unitStr = typeof unit === 'function' ? unit(numVal) : unit;
    displayValue = `${numVal}${unitStr}`;
  }

  return (
    <div className={`space-y-1.5 ${disabled ? 'opacity-50 pointer-events-none' : ''} ${className}`}>
      {label && (
        <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
          <span>{label}</span>
          <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">{displayValue}</span>
        </div>
      )}
      {description && (
        <p className="text-[10px] text-slate-400 dark:text-slate-500 mb-1">{description}</p>
      )}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={numVal}
        disabled={disabled}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-2 bg-slate-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-sky-500 transition-opacity"
      />
    </div>
  );
};

// --- Number Stepper ---
export const NCSNumberStepper: React.FC<NCSNumberStepperProps> = ({
  label,
  description,
  value,
  min = -Infinity,
  max = Infinity,
  step = 1,
  disabled = false,
  onChange,
  className = ''
}) => {
  const numVal = typeof value === 'number' ? value : 0;

  return (
    <div className={`space-y-1.5 ${disabled ? 'opacity-50 pointer-events-none' : ''} ${className}`}>
      {label && (
        <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
          <span>{label}</span>
          {description && <span className="text-[10px] text-slate-400">{description}</span>}
        </div>
      )}
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={disabled || numVal <= min}
          onClick={() => onChange(Math.max(min, numVal - step))}
          className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-neutral-900 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-200 dark:hover:bg-neutral-800 disabled:opacity-30 transition-colors"
        >
          -
        </button>
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={numVal}
          disabled={disabled}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className="flex-1 text-center py-1.5 bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-xl font-mono text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
        />
        <button
          type="button"
          disabled={disabled || numVal >= max}
          onClick={() => onChange(Math.min(max, numVal + step))}
          className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-neutral-900 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-200 dark:hover:bg-neutral-800 disabled:opacity-30 transition-colors"
        >
          +
        </button>
      </div>
    </div>
  );
};

// --- Segmented Control ---
export const NCSSegmented = <T extends any>({
  options,
  value,
  onChange,
  label,
  description,
  disabled = false,
  compact = false,
  className = ''
}: NCSSegmentedProps<T>): React.ReactElement => {
  return (
    <div className={`space-y-1.5 ${disabled ? 'opacity-50 pointer-events-none' : ''} ${className}`}>
      {label && (
        <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
          {label}
        </span>
      )}
      {description && (
        <p className="text-[10px] text-slate-400 dark:text-slate-500 mb-1 leading-normal">{description}</p>
      )}
      <div className={`flex flex-wrap bg-slate-100 dark:bg-neutral-950 p-1 rounded-xl gap-1 border border-slate-200/60 dark:border-neutral-900`}>
        {options.map((opt, idx) => {
          const isSelected = value === opt.value;
          return (
            <button
              key={idx}
              type="button"
              disabled={disabled || opt.disabled}
              onClick={() => onChange(opt.value)}
              className={`flex-1 min-w-[60px] ${compact ? 'py-1 text-[10px]' : 'py-1.5 text-xs'} font-bold rounded-lg transition-all ${
                isSelected
                  ? 'bg-white dark:bg-neutral-900 text-sky-600 dark:text-sky-400 shadow-sm border border-slate-200/50 dark:border-neutral-800'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {opt.label}
              {opt.badge && (
                <span className="ml-1.5 px-1 py-0.2 bg-sky-500/10 text-sky-500 text-[8px] rounded font-mono">
                  {opt.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// --- Select Dropdown (Custom Animated Selector) ---
export const NCSSelect = <T,>({
  options,
  value,
  onChange,
  label,
  description,
  placeholder = '请选择',
  searchable = false,
  clearable = false,
  disabled = false,
  className = ''
}: NCSSelectProps<T>): React.ReactElement => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightIndex, setHighlightIndex] = useState<number>(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value),
    [options, value]
  );

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!searchable || !q) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        (opt.description && opt.description.toLowerCase().includes(q))
    );
  }, [options, query, searchable]);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  const toggleOpen = () => {
    if (disabled) return;
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        const idx = options.findIndex((o) => o.value === value && !o.disabled);
        setHighlightIndex(idx >= 0 ? idx : 0);
        if (searchable) {
          window.requestAnimationFrame(() => searchInputRef.current?.focus());
        }
      } else {
        setQuery('');
      }
      return next;
    });
  };

  const selectOption = (opt: (typeof options)[number]) => {
    if (opt.disabled) return;
    onChange(opt.value);
    setIsOpen(false);
    setQuery('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (!isOpen) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        toggleOpen();
      }
      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
      setQuery('');
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filteredOptions.length === 0) return;
      let next = highlightIndex;
      for (let i = 0; i < filteredOptions.length; i++) {
        next = (next + 1) % filteredOptions.length;
        if (!filteredOptions[next]?.disabled) {
          setHighlightIndex(next);
          break;
        }
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredOptions.length === 0) return;
      let prev = highlightIndex;
      for (let i = 0; i < filteredOptions.length; i++) {
        prev = (prev - 1 + filteredOptions.length) % filteredOptions.length;
        if (!filteredOptions[prev]?.disabled) {
          setHighlightIndex(prev);
          break;
        }
      }
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const target = filteredOptions[highlightIndex];
      if (target && !target.disabled) {
        selectOption(target);
      }
    }
  };

  return (
    <div
      ref={rootRef}
      onKeyDown={handleKeyDown}
      className={`relative space-y-1.5 ${disabled ? 'opacity-50 pointer-events-none' : ''} ${className}`}
    >
      {label && (
        <label className="block text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">
          {label}
        </label>
      )}
      {description && (
        <p className="text-[10px] text-slate-400 dark:text-slate-500 ml-1 leading-normal">
          {description}
        </p>
      )}

      <button
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        disabled={disabled}
        onClick={toggleOpen}
        className={`w-full px-3.5 py-2.5 bg-slate-50 dark:bg-neutral-950 border rounded-xl text-xs font-bold flex items-center justify-between gap-2 transition-all cursor-pointer text-left ${
          isOpen
            ? 'border-sky-500 ring-2 ring-sky-500/20'
            : 'border-slate-200 dark:border-neutral-800 hover:border-slate-300 dark:hover:border-neutral-700'
        }`}
      >
        <span className={`truncate ${selectedOption ? 'text-slate-800 dark:text-white' : 'text-slate-400'}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        <span className="flex items-center gap-1.5 shrink-0">
          {clearable && selectedOption && (
            <span
              role="button"
              tabIndex={-1}
              aria-label="清除选择"
              onClick={(e) => {
                e.stopPropagation();
                onChange('' as unknown as T);
              }}
              className="p-0.5 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-neutral-800 transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3 h-3">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              </svg>
            </span>
          )}
          <NCSChevronIcon
            size={14}
            rotated={isOpen}
            className="text-slate-400 dark:text-slate-500"
          />
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="absolute left-0 right-0 z-[120] mt-1.5 rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-lg overflow-hidden"
          >
            {searchable && (
              <div className="p-2 border-b border-slate-100 dark:border-neutral-800">
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setHighlightIndex(0);
                  }}
                  placeholder="搜索选项..."
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 text-xs text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
                />
              </div>
            )}

            <ul
              role="listbox"
              className="max-h-56 overflow-y-auto custom-scrollbar p-1.5 space-y-0.5"
            >
              {filteredOptions.length === 0 ? (
                <li className="px-3 py-4 text-center text-xs text-slate-400 dark:text-slate-500">
                  无匹配项
                </li>
              ) : (
                filteredOptions.map((opt, idx) => {
                  const isSelected = opt.value === value;
                  const isHighlighted = idx === highlightIndex;
                  return (
                    <li
                      key={String(opt.value)}
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => !opt.disabled && setHighlightIndex(idx)}
                      onClick={() => selectOption(opt)}
                      className={`px-3 py-2 rounded-lg text-xs flex items-center justify-between gap-2 transition-colors ${
                        opt.disabled
                          ? 'opacity-40 cursor-not-allowed text-slate-400'
                          : isSelected
                            ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 font-bold cursor-pointer'
                            : isHighlighted
                              ? 'bg-slate-100 dark:bg-neutral-800 text-slate-900 dark:text-white font-semibold cursor-pointer'
                              : 'text-slate-700 dark:text-slate-300 font-medium cursor-pointer'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="truncate">{opt.label}</div>
                        {opt.description && (
                          <div className="text-[10px] text-slate-400 dark:text-slate-500 font-normal truncate mt-0.5">
                            {opt.description}
                          </div>
                        )}
                      </div>
                      {isSelected && (
                        <motion.svg
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-3.5 h-3.5 shrink-0 text-sky-500"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </motion.svg>
                      )}
                    </li>
                  );
                })
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

