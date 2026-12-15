"use client";

import Button from "../Button/Button";
import { purchase } from "@/data/site";
import { ui } from "@/lib/store";

type Props = {
  variant?: "primary" | "outline" | "text";
  tone?: "dark" | "light";
  className?: string;
  children?: React.ReactNode;
};

/**
 * "Order Volume 1". Links to the confirmed purchase destination when one is
 * configured in data/site.ts; until then it opens the pending dialog.
 */
export default function OrderButton({ variant = "primary", tone, className, children }: Props) {
  const label = children ?? purchase.label;
  if (purchase.status === "available" && purchase.url) {
    return (
      <Button href={purchase.url} variant={variant} tone={tone} className={className} target="_blank" rel="noopener">
        {label}
      </Button>
    );
  }
  return (
    <Button
      variant={variant}
      tone={tone}
      className={className}
      aria-haspopup="dialog"
      onClick={() => ui.set({ orderOpen: true, menuOpen: false })}
    >
      {label}
    </Button>
  );
}
