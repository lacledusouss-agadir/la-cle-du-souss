import type { ReactNode } from "react";

export default function PageShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t bg-[rgb(255,252,247)]">
      <div className="max-w-3xl mx-auto px-4 py-14">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-ink">{title}</h1>
          {subtitle ? (
            <p className="mt-2 text-ink/70">{subtitle}</p>
          ) : null}
        </div>

        <div className="rounded-3xl border border-ink/10 bg-white p-6 md:p-8 shadow-soft">
          {children}
        </div>
      </div>
    </section>
  );
}
