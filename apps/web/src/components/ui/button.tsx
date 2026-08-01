import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * Button component — UI_SPECIFICATION.md §19.7
 *
 * Variants:
 * - primary: accent-filled (main CTA)
 * - secondary: outline with text-primary
 * - ghost: transparent, hover bg
 * - destructive: red-filled (delete, remove)
 * - hero: pill-shaped accent (Play, Generate, Publish)
 * - action: orange-filled (Play, Record — always orange regardless of accent)
 *
 * Sizes: sm, md (default), lg, icon-sm, icon-md, icon-lg
 */

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors duration-fast ease-out-quad focus-visible:outline-none focus-visible:shadow-focus disabled:opacity-40 disabled:cursor-not-allowed select-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-accent text-text-inverse hover:bg-accent-hover active:bg-accent-active rounded-md',
        secondary:
          'bg-transparent text-text-primary border border-border-strong hover:bg-surface-hover rounded-md',
        ghost:
          'bg-transparent text-text-secondary hover:bg-surface-hover hover:text-text-primary rounded-md',
        destructive:
          'bg-destructive text-white hover:bg-destructive-hover active:bg-destructive-active rounded-md',
        hero: 'bg-accent text-text-inverse hover:bg-accent-hover active:bg-accent-active rounded-full font-semibold',
        action:
          'bg-action text-white hover:bg-action-hover active:bg-action-active rounded-full font-semibold',
      },
      size: {
        sm: 'h-7 px-3 text-sm gap-1.5',
        md: 'h-8 px-4 text-base',
        lg: 'h-10 px-6 text-md',
        'icon-sm': 'h-7 w-7 p-0',
        'icon-md': 'h-8 w-8 p-0',
        'icon-lg': 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
