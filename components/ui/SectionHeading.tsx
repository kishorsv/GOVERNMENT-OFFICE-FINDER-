import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <Reveal className={`mb-10 sm:mb-14 ${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className ?? ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="mt-4 text-3xl font-bold text-navy-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1] text-balance">{title}</h2>
      {description && <p className="mt-4 text-base leading-relaxed text-navy-600 sm:text-lg text-pretty">{description}</p>}
    </Reveal>
  );
}
