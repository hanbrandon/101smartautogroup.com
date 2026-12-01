interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export const SectionHeader = ({ title, subtitle }: SectionHeaderProps) => (
  <div className="mb-16">
    <h2 className="text-4xl md:text-7xl font-bold tracking-tighter mb-8 leading-[0.98] max-w-2xl text-theme-fg">
      {title}
    </h2>
    {subtitle && (
      <p className="text-lg text-theme-fg-muted max-w-lg leading-relaxed">
        {subtitle}
      </p>
    )}
  </div>
);
