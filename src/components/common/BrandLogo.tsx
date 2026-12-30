import { Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  to?: string;
  compact?: boolean;
  darkText?: boolean;
}

export function BrandLogo({ to = '/', compact = false, darkText = true }: BrandLogoProps) {
  return (
    <Link to={to} className="inline-flex items-center gap-2.5 group focus:outline-none">
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#5B45E8] to-[#8066F5] text-white shadow-md shadow-[#5B45E8]/25 transition-transform duration-200 group-hover:scale-105">
        <Layers className="h-5 w-5" />
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#10B981]" />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-lg font-extrabold tracking-tight ${
              darkText ? 'text-[#172033]' : 'text-white'
            }`}
          >
            HAPTECH <span className="text-[#5B45E8]">DIGITAL</span>
          </span>
          <span className="text-[10px] font-medium tracking-wider text-[#64748B] uppercase">
            Digital Marketplace
          </span>
        </div>
      )}
    </Link>
  );
}
