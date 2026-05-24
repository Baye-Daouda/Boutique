interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  children?: React.ReactNode;
}

export default function SectionHeader({
  badge,
  title,
  subtitle,
  align = "left",
  children,
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";

  return (
    <div
      className={`mb-12 lg:mb-16 ${align === "center" ? "flex flex-col items-center" : "flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"}`}
    >
      <div className={alignClass}>
        {badge && <p className="section-badge mb-4">{badge}</p>}
        <h2 className={`section-title ${alignClass}`}>{title}</h2>
        {subtitle && (
          <p className={`section-subtitle ${align === "center" ? "mx-auto" : ""}`}>
            {subtitle}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}
