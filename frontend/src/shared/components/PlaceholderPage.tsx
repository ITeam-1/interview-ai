interface PlaceholderPageProps {
  title: string;
}

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <h1>{title}</h1>
          <p>Раздел предусмотрен общей навигацией InterviewAI.</p>
        </div>
      </div>
      <div className="ui-card ui-card--lg placeholder-card">
        <div className="placeholder-icon">⌛</div>
        <h2>Раздел находится в разработке</h2>
        <p>Здесь появится функциональность соответствующего модуля.</p>
      </div>
    </section>
  );
}
