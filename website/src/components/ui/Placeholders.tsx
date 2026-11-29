import { Camera, PencilLine } from 'lucide-react';
import type { ReactNode } from 'react';

/** A frame where a real photo of the company will go. It says exactly which photo is missing. */
export function PhotoPlaceholder({ label, file, className = '' }: { label: string; file: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={`flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-wood-300/70 bg-cream px-4 text-center ${className}`}
    >
      <Camera className="h-5 w-5 text-wood-400" aria-hidden="true" />
      <p className="text-[13px] font-medium text-wood-600">{label}</p>
      <p className="text-[11px] text-faint">
        Placeholder · add <span className="font-medium">public/about/{file}</span>
      </p>
    </div>
  );
}

/** A note where real text about the company is still missing. */
export function TextPlaceholder({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-dashed border-wood-300/70 bg-cream px-5 py-4 text-[13px] leading-relaxed text-wood-600">
      <PencilLine className="mt-0.5 h-4 w-4 shrink-0 text-wood-400" aria-hidden="true" />
      <p>
        <span className="font-medium">Placeholder.</span> {children}
      </p>
    </div>
  );
}
