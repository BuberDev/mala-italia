interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  inverted?: boolean;
  centered?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  inverted = false,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={centered ? "text-center mx-auto" : ""}>
      <div className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
        {centered && <div className="h-px w-8 bg-[#C8A96E]/60" />}
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C8A96E]">
          {eyebrow}
        </p>
        <div className="h-px w-8 bg-[#C8A96E]/60" />
      </div>
      <h2
        className={`mt-4 font-[family-name:var(--font-cormorant)] text-5xl font-semibold italic leading-[0.95] sm:text-6xl lg:text-7xl ${
          inverted ? "text-white" : "text-[#121F17]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base leading-8 ${
            inverted ? "text-[#F5EDE0]/75" : "text-[#2C4A3B]"
          } ${centered ? "mx-auto max-w-2xl" : "max-w-lg"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
