import { cn } from '@/lib/utils';

type Variant = 'bestseller' | 'new' | 'custom' | 'sale' | 'featured';

interface BadgeProps {
  variant: Variant;
  className?: string;
}

const variantClasses: Record<Variant, string> = {
  bestseller: 'bg-brand-dark text-brand-cream',
  new:        'bg-brand-rose text-white',
  custom:     'bg-brand-sage text-white',
  sale:       'bg-red-500 text-white',
  featured:   'bg-brand-blush text-brand-dark',
};

const variantLabels: Record<Variant, string> = {
  bestseller: 'Bestseller',
  new:        'New',
  custom:     'Custom',
  sale:       'Sale',
  featured:   'Featured',
};

export default function Badge({ variant, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block text-[0.6rem] font-semibold tracking-widest uppercase px-2 py-1 rounded-sm leading-none',
        variantClasses[variant],
        className
      )}
    >
      {variantLabels[variant]}
    </span>
  );
}

// Legacy named export for backward compat
export { Badge };
