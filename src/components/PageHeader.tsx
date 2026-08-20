type PageHeaderProps = {
  badge?: string;
  title: string;
  highlight?: string;
  description?: string;
};

export default function PageHeader({ badge, title, highlight, description }: PageHeaderProps) {
  return (
    <div className="mb-12">
      {badge && <span className="section-badge mb-4">{badge}</span>}
      <h1 className="text-4xl font-black tracking-tight text-white md:text-5xl">
        {title}
        {highlight && (
          <>
            {' '}
            <span className="text-gradient">{highlight}</span>
          </>
        )}
      </h1>
      {description && (
        <p className="mt-3 max-w-2xl text-base text-muted md:text-lg">{description}</p>
      )}
    </div>
  );
}
