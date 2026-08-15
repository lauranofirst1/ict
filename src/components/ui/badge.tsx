import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold", {
  variants: {
    variant: {
      normal: "bg-emerald-50 text-normal ring-1 ring-emerald-100",
      warning: "bg-amber-50 text-warning ring-1 ring-amber-100",
      danger: "bg-red-50 text-danger ring-1 ring-red-100",
      navy: "bg-slate-100 text-primaryNavy ring-1 ring-slate-200",
      outline: "bg-white text-mutedText ring-1 ring-borderLine",
    },
  },
  defaultVariants: {
    variant: "outline",
  },
});

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}
