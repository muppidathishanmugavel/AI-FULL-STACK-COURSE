import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react';
import { AlertCircle, X } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'emerald' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#5B45E8]/40 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary: 'bg-[#5B45E8] text-white hover:bg-[#4934D4] shadow-sm shadow-[#5B45E8]/20',
    secondary: 'bg-[#8066F5]/15 text-[#5B45E8] hover:bg-[#8066F5]/25',
    outline: 'border border-slate-200 bg-white text-[#172033] hover:bg-slate-50 hover:border-slate-300',
    ghost: 'text-[#64748B] hover:text-[#172033] hover:bg-slate-100',
    emerald: 'bg-[#10B981] text-white hover:bg-[#059669] shadow-sm shadow-[#10B981]/20',
    danger: 'bg-rose-600 text-white hover:bg-rose-700',
  };

  const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
}

interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'emerald' | 'amber' | 'rose' | 'slate' | 'violet';
  className?: string;
}

export function Badge({ children, variant = 'slate', className = '' }: BadgeProps) {
  const variants: Record<NonNullable<BadgeProps['variant']>, string> = {
    primary: 'bg-[#5B45E8]/10 text-[#5B45E8] border-[#5B45E8]/20',
    violet: 'bg-[#8066F5]/15 text-[#5B45E8] border-[#8066F5]/25',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    rose: 'bg-rose-50 text-rose-700 border-rose-200',
    slate: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

export function Card({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/50 ${className}`}
    >
      {children}
    </div>
  );
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-medium text-[#172033]">{label}</label>}
      <input
        className={`w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#172033] placeholder:text-slate-400 focus:border-[#5B45E8] focus:outline-none focus:ring-2 focus:ring-[#5B45E8]/20 ${
          error ? 'border-rose-400' : ''
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
    </div>
  );
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  children: ReactNode;
}

export function Select({ label, error, className = '', children, ...props }: SelectProps) {
  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-medium text-[#172033]">{label}</label>}
      <select
        className={`w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#172033] focus:border-[#5B45E8] focus:outline-none focus:ring-2 focus:ring-[#5B45E8]/20 ${
          error ? 'border-rose-400' : ''
        } ${className}`}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
    </div>
  );
}

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  maxWidth?: string;
}

export function Modal({ open, onClose, title, children, maxWidth = 'max-w-lg' }: ModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className={`w-full ${maxWidth} rounded-2xl bg-white p-6 shadow-2xl`}>
        <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-display text-lg font-bold text-[#172033]">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function DemoModeNotice({
  title = 'Phase 1 Frontend Demonstration Mode',
  description,
}: {
  title?: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-[#8066F5]/30 bg-[#5B45E8]/5 p-3.5 text-sm text-[#172033]">
      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#5B45E8]" />
      <div>
        <p className="font-semibold text-[#5B45E8]">{title}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-[#64748B]">{description}</p>
      </div>
    </div>
  );
}
