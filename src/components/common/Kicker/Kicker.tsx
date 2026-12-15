import styles from "./Kicker.module.css";

type Props = { numeral: string; children: React.ReactNode; className?: string; tone?: "dark" | "light" };

/** Chapter label in the documentary (mono) voice: "IV —— Inside Volume I". */
export default function Kicker({ numeral, children, className, tone = "dark" }: Props) {
  return (
    <p className={[styles.kicker, tone === "light" && styles.light, className].filter(Boolean).join(" ")} data-rise="">
      <span className={styles.num}>{numeral}</span>
      <span className={styles.rule} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
