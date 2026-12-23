import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

// Context automatically bridged by NCSButton / NCSIconButton on click
const IconTriggerContext = createContext<number>(0);

export const NCSIconTriggerProvider: React.FC<{
  trigger: number;
  children: React.ReactNode;
}> = ({ trigger, children }) => (
  <IconTriggerContext.Provider value={trigger}>
    {children}
  </IconTriggerContext.Provider>
);

export function useIconTrigger(externalTrigger?: number): [number, () => void] {
  const ctxTrigger = useContext(IconTriggerContext);
  const [localTrigger, setLocalTrigger] = useState(0);
  const combined = (externalTrigger ?? 0) + ctxTrigger + localTrigger;
  return [combined, () => setLocalTrigger((c) => c + 1)];
}

export interface NCSAnimatedIconProps {
  size?: number;
  className?: string;
  triggerKey?: number;
}

// 1. Directional Arrow: flies out in pointing direction and returns from opposite side moving forward
export interface NCSArrowIconProps extends NCSAnimatedIconProps {
  direction?: 'left' | 'right' | 'up' | 'down';
}

export const NCSArrowIcon: React.FC<NCSArrowIconProps> = ({
  direction = 'left',
  size = 16,
  className = '',
  triggerKey,
}) => {
  const groupRef = useRef<SVGGElement>(null);
  const [trigger, fire] = useIconTrigger(triggerKey);
  const prevTriggerRef = useRef(trigger);

  useEffect(() => {
    if (trigger === prevTriggerRef.current) return;
    prevTriggerRef.current = trigger;

    const el = groupRef.current;
    if (!el) return;

    const dx = direction === 'left' ? -24 : direction === 'right' ? 24 : 0;
    const dy = direction === 'up' ? -24 : direction === 'down' ? 24 : 0;

    el.getAnimations().forEach((anim) => anim.cancel());
    el.animate(
      [
        { transform: 'translate(0px, 0px)', opacity: 1, offset: 0, easing: 'cubic-bezier(0.4, 0, 1, 1)' },
        { transform: `translate(${dx}px, ${dy}px)`, opacity: 0, offset: 0.36 },
        { transform: `translate(${-dx}px, ${-dy}px)`, opacity: 0, offset: 0.37, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
        { transform: 'translate(0px, 0px)', opacity: 1, offset: 1 },
      ],
      { duration: 480, fill: 'none' }
    );
  }, [trigger, direction]);

  const rotation =
    direction === 'left'
      ? 0
      : direction === 'right'
        ? 180
        : direction === 'up'
          ? 90
          : -90;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      onClick={fire}
      className={`overflow-hidden ${className}`}
    >
      <g ref={groupRef}>
        <g transform={`rotate(${rotation} 12 12)`}>
          <path d="M19 12H5" />
          <path d="M12 19l-7-7 7-7" />
        </g>
      </g>
    </svg>
  );
};

// 2. Refresh: clockwise arrows rotating clockwise on click or continuous spin
export interface NCSRefreshIconProps extends NCSAnimatedIconProps {
  spinning?: boolean;
}

export const NCSRefreshIcon: React.FC<NCSRefreshIconProps> = ({
  size = 16,
  className = '',
  triggerKey,
  spinning = false,
}) => {
  const [trigger, fire] = useIconTrigger(triggerKey);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      onClick={fire}
      animate={spinning ? { rotate: [0, 360] } : { rotate: trigger * 360 }}
      transition={
        spinning
          ? { repeat: Infinity, duration: 0.9, ease: 'linear' }
          : { type: 'spring', stiffness: 220, damping: 18 }
      }
      className={className}
    >
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </motion.svg>
  );
};

// 3. Menu / Hamburger: 3 bars spin and converge into a crisp centered X
export interface NCSMenuIconProps {
  isOpen: boolean;
  size?: number;
  className?: string;
}

export const NCSMenuIcon: React.FC<NCSMenuIconProps> = ({
  isOpen,
  size = 16,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <g transform="translate(12 12)">
        <motion.g
          initial={false}
          animate={{ y: isOpen ? 0 : -5.5 }}
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
        >
          <motion.rect
            x="-8"
            y="-1.1"
            width="16"
            height="2.2"
            rx="1.1"
            initial={false}
            animate={{ rotate: isOpen ? 135 : 0 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          />
        </motion.g>

        <motion.rect
          x="-8"
          y="-1.1"
          width="16"
          height="2.2"
          rx="1.1"
          initial={false}
          animate={{
            opacity: isOpen ? 0 : 1,
            scaleX: isOpen ? 0.15 : 1,
            rotate: isOpen ? 90 : 0,
          }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
        />

        <motion.g
          initial={false}
          animate={{ y: isOpen ? 0 : 5.5 }}
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
        >
          <motion.rect
            x="-8"
            y="-1.1"
            width="16"
            height="2.2"
            rx="1.1"
            initial={false}
            animate={{ rotate: isOpen ? -135 : 0 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          />
        </motion.g>
      </g>
    </svg>
  );
};

// 4. Theme Celestial Horizon: Sun sets below horizon while crescent Moon rises (and vice versa)
export interface NCSThemeIconProps {
  isDark: boolean;
  size?: number;
  className?: string;
}

export const NCSThemeIcon: React.FC<NCSThemeIconProps> = ({
  isDark,
  size = 16,
  className = '',
}) => {
  const uid = React.useId().replace(/:/g, '');
  const clipId = `ncs-horizon-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="24" height="19" />
        </clipPath>
      </defs>

      <line x1="3" y1="19" x2="21" y2="19" className="opacity-55" />

      <g clipPath={`url(#${clipId})`}>
        {/* Sun */}
        <motion.g
          initial={false}
          animate={{
            y: isDark ? 14 : 0,
            opacity: isDark ? 0 : 1,
            scale: isDark ? 0.65 : 1,
            rotate: isDark ? -45 : 0,
          }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          transition={{ type: 'spring', stiffness: 240, damping: 22 }}
        >
          <circle cx="12" cy="11" r="3.8" />
          <line x1="12" y1="3.5" x2="12" y2="5" />
          <line x1="12" y1="17" x2="12" y2="18.5" />
          <line x1="4.5" y1="11" x2="6" y2="11" />
          <line x1="18" y1="11" x2="19.5" y2="11" />
          <line x1="6.7" y1="5.7" x2="7.76" y2="6.76" />
          <line x1="16.24" y1="15.24" x2="17.3" y2="16.3" />
          <line x1="17.3" y1="5.7" x2="16.24" y2="6.76" />
          <line x1="7.76" y1="15.24" x2="6.7" y2="16.3" />
        </motion.g>

        {/* Crescent Moon & Stars */}
        <motion.g
          initial={false}
          animate={{
            y: isDark ? 0 : 15,
            opacity: isDark ? 1 : 0,
            scale: isDark ? 1 : 0.65,
            rotate: isDark ? 0 : 35,
          }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          transition={{ type: 'spring', stiffness: 240, damping: 22 }}
        >
          <path d="M16.5 13.5A5.5 5.5 0 0 1 9.5 6.5a5.5 5.5 0 1 0 7 7z" />
          <motion.circle
            cx="17.5"
            cy="5.5"
            r="0.8"
            fill="currentColor"
            stroke="none"
            animate={isDark ? { scale: [0.6, 1.2, 1], opacity: [0, 1, 0.9] } : { scale: 0, opacity: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          />
          <motion.circle
            cx="19.5"
            cy="9"
            r="0.6"
            fill="currentColor"
            stroke="none"
            animate={isDark ? { scale: [0.6, 1.2, 1], opacity: [0, 1, 0.8] } : { scale: 0, opacity: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
          />
        </motion.g>
      </g>
    </svg>
  );
};

// 5. Copy -> Checkmark morph
export interface NCSCopyIconProps {
  copied: boolean;
  size?: number;
  className?: string;
}

export const NCSCopyIcon: React.FC<NCSCopyIconProps> = ({
  copied,
  size = 16,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <motion.g
        initial={false}
        animate={{ opacity: copied ? 0 : 1, scale: copied ? 0.7 : 1 }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        transition={{ duration: 0.16 }}
      >
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </motion.g>
      <motion.path
        d="M5 13l4 4L19 7"
        initial={false}
        animate={{ pathLength: copied ? 1 : 0, opacity: copied ? 1 : 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      />
    </svg>
  );
};

// 6. Bell: pendulum swing from top crown on click
export const NCSBellIcon: React.FC<NCSAnimatedIconProps> = ({
  size = 16,
  className = '',
  triggerKey,
}) => {
  const groupRef = useRef<SVGGElement>(null);
  const [trigger, fire] = useIconTrigger(triggerKey);
  const prevTriggerRef = useRef(trigger);

  useEffect(() => {
    if (trigger === prevTriggerRef.current) return;
    prevTriggerRef.current = trigger;

    const el = groupRef.current;
    if (!el) return;

    el.getAnimations().forEach((anim) => anim.cancel());
    el.animate(
      [
        { transform: 'rotate(0deg)', offset: 0 },
        { transform: 'rotate(-18deg)', offset: 0.16 },
        { transform: 'rotate(16deg)', offset: 0.34 },
        { transform: 'rotate(-11deg)', offset: 0.52 },
        { transform: 'rotate(7deg)', offset: 0.7 },
        { transform: 'rotate(-3deg)', offset: 0.85 },
        { transform: 'rotate(0deg)', offset: 1 },
      ],
      { duration: 620, easing: 'ease-in-out', fill: 'none' }
    );
  }, [trigger]);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      onClick={fire}
      className={className}
    >
      <g
        ref={groupRef}
        style={{ transformBox: 'fill-box', transformOrigin: '50% 8%' }}
      >
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </g>
    </svg>
  );
};

// 7. Heart: spring bounce + radial spark lines on activation
export interface NCSHeartIconProps {
  liked: boolean;
  size?: number;
  className?: string;
}

export const NCSHeartIcon: React.FC<NCSHeartIconProps> = ({
  liked,
  size = 16,
  className = '',
}) => {
  const rays = [0, 60, 120, 180, 240, 300];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`overflow-visible ${className}`}
    >
      {rays.map((deg) => (
        <motion.line
          key={deg}
          x1="12"
          y1="2"
          x2="12"
          y2="0"
          transform={`rotate(${deg} 12 12)`}
          initial={false}
          animate={
            liked
              ? { opacity: [0, 1, 0], scaleY: [0.4, 1.2, 0.2], y: [2, -2, -4] }
              : { opacity: 0 }
          }
          transition={{ duration: 0.45, ease: 'easeOut' }}
        />
      ))}
      <motion.path
        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
        fill={liked ? 'currentColor' : 'none'}
        initial={false}
        animate={{ scale: liked ? [1, 1.26, 0.94, 1] : 1 }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        transition={{ duration: 0.35 }}
      />
    </svg>
  );
};

// 8. Lock / Unlock: shackle hinges open cleanly from left post while staying anchored to body
export interface NCSLockIconProps {
  locked: boolean;
  size?: number;
  className?: string;
}

export const NCSLockIcon: React.FC<NCSLockIconProps> = ({
  locked,
  size = 16,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`overflow-visible ${className}`}
    >
      <motion.path
        d="M7 11V7a5 5 0 0 1 10 0v4"
        initial={false}
        animate={{ rotate: locked ? 0 : -26 }}
        style={{ transformBox: 'fill-box', transformOrigin: '0% 100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
      />
      <motion.g
        initial={false}
        animate={{ y: locked ? 0 : 1 }}
        transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      >
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <circle cx="12" cy="16.5" r="1" fill="currentColor" stroke="none" />
      </motion.g>
    </svg>
  );
};

// 9. Send / Paper Plane: always launches diagonally top-right and returns from bottom-left moving forward
export const NCSSendIcon: React.FC<NCSAnimatedIconProps> = ({
  size = 16,
  className = '',
  triggerKey,
}) => {
  const groupRef = useRef<SVGGElement>(null);
  const [trigger, fire] = useIconTrigger(triggerKey);
  const prevTriggerRef = useRef(trigger);

  useEffect(() => {
    if (trigger === prevTriggerRef.current) return;
    prevTriggerRef.current = trigger;

    const el = groupRef.current;
    if (!el) return;

    el.getAnimations().forEach((anim) => anim.cancel());
    el.animate(
      [
        { transform: 'translate(0px, 0px)', opacity: 1, offset: 0, easing: 'cubic-bezier(0.4, 0, 1, 1)' },
        { transform: 'translate(24px, -24px)', opacity: 0, offset: 0.36 },
        { transform: 'translate(-22px, 22px)', opacity: 0, offset: 0.37, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
        { transform: 'translate(0px, 0px)', opacity: 1, offset: 1 },
      ],
      { duration: 520, fill: 'none' }
    );
  }, [trigger]);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      onClick={fire}
      className={`overflow-hidden ${className}`}
    >
      <g ref={groupRef}>
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </g>
    </svg>
  );
};

// 10. Trash: lid hinges open from left corner on click
export const NCSTrashIcon: React.FC<NCSAnimatedIconProps> = ({
  size = 16,
  className = '',
  triggerKey,
}) => {
  const lidRef = useRef<SVGGElement>(null);
  const [trigger, fire] = useIconTrigger(triggerKey);
  const prevTriggerRef = useRef(trigger);

  useEffect(() => {
    if (trigger === prevTriggerRef.current) return;
    prevTriggerRef.current = trigger;

    const el = lidRef.current;
    if (!el) return;

    el.getAnimations().forEach((anim) => anim.cancel());
    el.animate(
      [
        { transform: 'translateY(0px) rotate(0deg)', offset: 0 },
        { transform: 'translateY(-2.5px) rotate(-18deg)', offset: 0.42 },
        { transform: 'translateY(0px) rotate(0deg)', offset: 1 },
      ],
      { duration: 400, easing: 'ease-in-out', fill: 'none' }
    );
  }, [trigger]);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      onClick={fire}
      className={`overflow-visible ${className}`}
    >
      <g
        ref={lidRef}
        style={{ transformBox: 'fill-box', transformOrigin: '0% 100%' }}
      >
        <polyline points="3 6 5 6 21 6" />
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </g>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </svg>
  );
};

// 11. Chevron: smooth directional rotation
export interface NCSChevronIconProps {
  rotated?: boolean;
  size?: number;
  className?: string;
}

export const NCSChevronIcon: React.FC<NCSChevronIconProps> = ({
  rotated = false,
  size = 16,
  className = '',
}) => {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={false}
      animate={{ rotate: rotated ? 180 : 0 }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      className={className}
    >
      <polyline points="6 9 12 15 18 9" />
    </motion.svg>
  );
};

// 12. Search: lens tilts and nudges cleanly on click
export const NCSSearchIcon: React.FC<NCSAnimatedIconProps> = ({
  size = 16,
  className = '',
  triggerKey,
}) => {
  const groupRef = useRef<SVGGElement>(null);
  const [trigger, fire] = useIconTrigger(triggerKey);
  const prevTriggerRef = useRef(trigger);

  useEffect(() => {
    if (trigger === prevTriggerRef.current) return;
    prevTriggerRef.current = trigger;

    const el = groupRef.current;
    if (!el) return;

    el.getAnimations().forEach((anim) => anim.cancel());
    el.animate(
      [
        { transform: 'scale(1) rotate(0deg)', offset: 0 },
        { transform: 'scale(1.16) rotate(-12deg)', offset: 0.4 },
        { transform: 'scale(0.95) rotate(6deg)', offset: 0.72 },
        { transform: 'scale(1) rotate(0deg)', offset: 1 },
      ],
      { duration: 360, easing: 'ease-out', fill: 'none' }
    );
  }, [trigger]);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      onClick={fire}
      className={className}
    >
      <g
        ref={groupRef}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </g>
    </svg>
  );
};
