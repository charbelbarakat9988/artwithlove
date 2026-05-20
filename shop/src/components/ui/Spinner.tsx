import { cn } from '@/lib/utils';

type Size = 'sm' | 'md' | 'lg';

interface SpinnerProps {
  size?: Size;
  className?: string;
}

const sizes: Record<Size, { svg: string; stroke: number }> = {
  sm: { svg: '16', stroke: 2 },
  md: { svg: '28', stroke: 2.5 },
  lg: { svg: '44', stroke: 3 },
};

export default function Spinner({ size = 'md', className }: SpinnerProps) {
  const { svg, stroke } = sizes[size];
  const r = (Number(svg) - stroke * 2) / 2;
  const cx = Number(svg) / 2;
  const circumference = 2 * Math.PI * r;

  return (
    <svg
      width={svg}
      height={svg}
      viewBox={`0 0 ${svg} ${svg}`}
      fill="none"
      className={cn('animate-spin', className)}
      role="status"
      aria-label="Loading"
    >
      {/* Track */}
      <circle
        cx={cx}
        cy={cx}
        r={r}
        stroke="#f0d5d7"
        strokeWidth={stroke}
      />
      {/* Spinner arc */}
      <circle
        cx={cx}
        cy={cx}
        r={r}
        stroke="#c9848a"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * 0.75}
      />
    </svg>
  );
}

export function SpinnerPage() {
  return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <Spinner size="lg" />
    </div>
  );
}

// Named export for backward compat
export { Spinner };
