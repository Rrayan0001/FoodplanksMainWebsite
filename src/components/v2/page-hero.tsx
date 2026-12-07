import type { ReactNode } from "react";

export function PageHero({
  kicker,
  title,
  sub,
  children,
}: {
  kicker: string;
  title: ReactNode;
  sub?: string;
  children?: ReactNode;
}) {
  return (
    <section className="v2-page-hero">
      <div className="wrap">
        <p className="v2-kicker">{kicker}</p>
        <h1 className="v2-page-title">{title}</h1>
        {sub ? <p className="v2-page-sub">{sub}</p> : null}
        {children}
      </div>
    </section>
  );
}
