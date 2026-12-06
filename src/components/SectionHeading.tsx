type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, text, align = "left" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? <p className="text-sm font-semibold text-noble-orange">{eyebrow}</p> : null}
      <h2 className="mt-3 text-4xl font-medium leading-[1.1] tracking-[-0.03em] text-noble-ink sm:text-5xl">
        {title}
      </h2>
      {text ? <p className="mt-4 text-lg leading-[1.55] text-noble-slate">{text}</p> : null}
    </div>
  );
}
