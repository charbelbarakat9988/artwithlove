import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  className?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...rest }, ref) => {
    const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="font-sans text-xs font-medium text-brand-dark/70 uppercase tracking-wider"
          >
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={cn(
            'w-full border border-brand-blush rounded-sm bg-white px-4 py-3 text-sm font-light text-brand-dark placeholder:text-brand-muted/50',
            'focus:outline-none focus:border-brand-rose transition-colors duration-200',
            error && 'border-brand-rose/70',
            className
          )}
          {...rest}
        />
        {error && (
          <p className="font-sans text-xs text-brand-rose font-light mt-0.5">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
