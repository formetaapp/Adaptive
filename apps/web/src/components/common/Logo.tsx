import { cn } from '@/lib/utils';

/**
 * Logo — Aether Studio wordmark.
 *
 * 24px mark + wordmark. Clickable to return to dashboard.
 * UI_SPECIFICATION.md §7.1 (top bar left section).
 */

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

const SIZE_MAP = {
  sm: { mark: 16, text: 'text-sm' },
  md: { mark: 24, text: 'text-base' },
  lg: { mark: 32, text: 'text-lg' },
} as const;

export function Logo({ className, size = 'md', showWordmark = true }: LogoProps) {
  const dims = SIZE_MAP[size];

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <svg
        width={dims.mark}
        height={dims.mark}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Stylized "A" mark — three converging lines forming a peak */}
        <path
          d="M16 4L4 28H10L16 14L22 28H28L16 4Z"
          fill="var(--accent)"
        />
        <path
          d="M12 22H20"
          stroke="var(--accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      {showWordmark && (
        <span
          className={cn(
            'font-display font-semibold tracking-tight text-text-primary',
            dims.text
          )}
        >
          Aether Studio
        </span>
      )}
    </div>
  );
}
