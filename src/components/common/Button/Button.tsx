import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import styles from "./Button.module.css";

type Variant = "primary" | "outline" | "text";
type Tone = "dark" | "light";

type Common = { variant?: Variant; tone?: Tone; children: ReactNode; className?: string };
type AsLink = Common & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "className" | "children">;
type AsButton = Common & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

/**
 * Editorial button. `primary` = gold-lit fill, `outline` = hairline frame,
 * `text` = underlined link with a drawn rule. `tone="light"` for ivory grounds.
 */
export default function Button(props: AsLink | AsButton) {
  const { variant = "primary", tone = "dark", children, className } = props;
  const cls = [styles.button, styles[variant], styles[tone], className].filter(Boolean).join(" ");
  const inner = (
    <>
      <span className={styles.label}>{children}</span>
      {variant !== "text" && <span className={styles.arrow} aria-hidden="true" />}
    </>
  );

  if (props.href !== undefined) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { variant: _v, tone: _t, children: _c, className: _cn, ...rest } = props as AsLink;
    // Internal pages navigate client-side; hashes and external URLs stay plain links.
    if (rest.href.startsWith("/") && !rest.href.startsWith("//")) {
      return (
        <Link {...rest} href={rest.href} className={cls}>
          {inner}
        </Link>
      );
    }
    return (
      <a {...rest} className={cls}>
        {inner}
      </a>
    );
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _v, tone: _t, children: _c, className: _cn, ...rest } = props as AsButton;
  return (
    <button type="button" {...rest} className={cls}>
      {inner}
    </button>
  );
}
