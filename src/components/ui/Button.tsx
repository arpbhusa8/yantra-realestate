import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const button = cva(
  "inline-flex items-center justify-center gap-2 font-medium uppercase tracking-[0.14em] text-[11px] transition-colors duration-200 ease-[var(--ease-editorial)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink/40 disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "bg-ink text-bg hover:bg-ink/85 px-7 py-4",
        accent:
          "bg-accent text-bg hover:bg-accent-hover px-7 py-4",
        outline:
          "border border-ink text-ink hover:bg-ink hover:text-bg px-7 py-4",
        ghost: "text-ink hover:text-accent px-2 py-2",
        link: "text-ink underline-offset-[6px] hover:underline decoration-accent decoration-1",
      },
      size: {
        sm: "text-[10px] px-5 py-3",
        md: "",
        lg: "text-xs px-9 py-5",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof button> & {
    href?: string;
    asChild?: boolean;
  };

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { className, variant, size, href, ...props },
  ref
) {
  if (href) {
    return (
      <Link
        href={href}
        className={cn(button({ variant, size }), className)}
      >
        {props.children}
      </Link>
    );
  }
  return (
    <button
      ref={ref}
      className={cn(button({ variant, size }), className)}
      {...props}
    />
  );
});
