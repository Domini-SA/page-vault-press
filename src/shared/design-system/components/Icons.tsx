import type { ReactNode } from 'react';

import { cn } from '../cn';

// Ícones do 07: traço de 2 px, cantos retos, grade de 24 px. A cor vem do contexto (currentColor).
function Svg({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={cn('size-5 shrink-0', className)}
    >
      {children}
    </svg>
  );
}

type P = { className?: string };

export const ArrowIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </Svg>
);
export const CheckIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
);
export const WarningIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M12 3 2.5 20h19L12 3Z" />
    <path d="M12 10v4.5M12 17.5v.01" />
  </Svg>
);
export const LockIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" />
  </Svg>
);
export const DownloadIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M12 3v12M6.5 9.5 12 15l5.5-5.5M4 20h16" />
  </Svg>
);
export const PlusIcon = ({ open, className }: P & { open: boolean }) => (
  <Svg className={className}>
    <path d="M5 12h14" />
    {!open && <path d="M12 5v14" />}
  </Svg>
);
export const MenuIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
);
export const CloseIcon = ({ className }: P) => (
  <Svg className={className}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
);
