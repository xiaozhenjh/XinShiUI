import React from 'react';
import { PanInfo } from 'motion/react';

export interface LocalizedText {
  i18nKey?: string;
  fallbackText: string;
}

export type NCSVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline' | 'neutral' | 'success' | 'warning' | 'info';
export type NCSSize = 'xs' | 'sm' | 'md' | 'lg';

// Error Boundary Props
export interface NCSErrorBoundaryProps {
  id?: string;
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

// Animated Panel Props
export interface NCSAnimatedPanelProps {
  children: React.ReactNode;
  isOpen: boolean;
  className?: string;
  onPointerDown?: (e: React.PointerEvent) => void;
}

// Button Props
export interface NCSButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
}

// Icon Button Props
export interface NCSIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  tooltip?: string;
  rounded?: boolean;
}

// Card Props
export interface NCSCardProps {
  children: React.ReactNode;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  className?: string;
  footer?: React.ReactNode;
  headerAction?: React.ReactNode;
  onClick?: () => void;
}

// Input Props
export interface NCSInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

// Toggle / Switch Props
export interface NCSToggleProps {
  label: React.ReactNode;
  enabled: boolean;
  onChange: (enabled: boolean) => void;
  description?: React.ReactNode;
  disabled?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

// Checkbox Props
export interface NCSCheckboxProps {
  label: React.ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  description?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

// Slider Props
export interface NCSSliderProps {
  label?: React.ReactNode;
  description?: React.ReactNode;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string | ((val: number) => string);
  formatValue?: (val: number) => string;
  disabled?: boolean;
  onChange: (value: number) => void;
  className?: string;
}

// Number Stepper Props
export interface NCSNumberStepperProps {
  label?: React.ReactNode;
  description?: React.ReactNode;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  onChange: (value: number) => void;
  className?: string;
}

// Segmented Option & Props
export interface NCSSegmentedOption<T = any> {
  value: T;
  label: React.ReactNode;
  badge?: React.ReactNode;
  disabled?: boolean;
}

export interface NCSSegmentedProps<T = any> {
  options: NCSSegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label?: React.ReactNode;
  description?: React.ReactNode;
  disabled?: boolean;
  compact?: boolean;
  className?: string;
}

// Select Props
export interface NCSSelectOption<T = any> {
  value: T;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface NCSSelectProps<T = any> {
  options: NCSSelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label?: React.ReactNode;
  description?: React.ReactNode;
  placeholder?: string;
  searchable?: boolean;
  clearable?: boolean;
  disabled?: boolean;
  className?: string;
}

// Header Props
export interface NCSHeaderProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  onBack?: () => void;
  center?: boolean;
  actions?: React.ReactNode;
  className?: string;
}

// Tab Props
export interface NCSTab {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
  badge?: React.ReactNode;
  disabled?: boolean;
}

export interface NCSTabsProps {
  tabs: NCSTab[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
  headerContent?: React.ReactNode;
  subHeader?: React.ReactNode;
  compact?: boolean;
}

// Modal Props
export interface NCSModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  overlayClassName?: string;
  fullScreenOnMobile?: boolean;
  closeOnEsc?: boolean;
}

// Confirm Dialog Props
export interface NCSConfirmDialogProps {
  isOpen: boolean;
  title: string;
  description: React.ReactNode;
  onConfirm: () => void;
  onCancel?: () => void;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'primary';
  isLoading?: boolean;
}

// Badge Props
export interface NCSBadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'neutral' | 'info';
  size?: 'xs' | 'sm' | 'md';
  dot?: boolean;
  className?: string;
}

// Alert Props
export interface NCSAlertProps {
  title?: React.ReactNode;
  children: React.ReactNode;
  variant?: 'info' | 'success' | 'warning' | 'danger';
  onClose?: () => void;
  className?: string;
}

// Progress Bar Props
export interface NCSProgressBarProps {
  value: number;
  max?: number;
  label?: React.ReactNode;
  showPercentage?: boolean;
  variant?: 'primary' | 'success' | 'warning' | 'danger';
  animation?: 'smooth' | 'spring' | 'pulse' | 'stepped';
  striped?: boolean;
  indeterminate?: boolean;
  steps?: number;
  className?: string;
}

// Empty State Props
export interface NCSEmptyStateProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

// Accordion Props
export interface NCSAccordionProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  defaultExpanded?: boolean;
  isExpanded?: boolean;
  onToggle?: (expanded: boolean) => void;
  badge?: React.ReactNode;
  className?: string;
}
