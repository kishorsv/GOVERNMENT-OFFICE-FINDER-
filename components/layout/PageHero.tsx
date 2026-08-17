import { Reveal } from "../ui/Reveal";

export function PageHero({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-16 pt-32 text-white sm:pb-20 sm:pt-36">
      <div className="absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-900" />
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary-600/25 blur-[110px]" />
        <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-mint-600/15 blur-[100px]" />
      </div>
      <div className="container-civic relative">
        <Reveal>
          {eyebrow && <span className="eyebrow !border-white/15 !bg-white/10 !text-primary-200">{eyebrow}</span>}
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl text-balance">{title}</h1>
          {description && <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base text-pretty">{description}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
