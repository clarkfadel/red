import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-line">
      <div className="shell pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-24">
        <p className="eyebrow animate-fade-up">{eyebrow}</p>
        <h1 className="display-title mt-5 max-w-4xl animate-fade-up [animation-delay:60ms]">{title}</h1>
        {children && <div className="lead mt-6 max-w-2xl animate-fade-up [animation-delay:120ms]">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title mt-4 max-w-3xl">{title}</h2>
      {children && <div className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-muted">{children}</div>}
    </div>
  );
}
