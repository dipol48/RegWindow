interface PageIntroProps {
  title: string;
  accent: string;
  copy: string;
  status: string;
}

export function PageIntro({ title, accent, copy, status }: PageIntroProps) {
  return (
    <section className="intro" aria-labelledby="page-intro-title">
      <p className="eyebrow">REGWINDOW · ЛОКАЛЬНАЯ ДЕМОНСТРАЦИЯ</p>
      <h1 id="page-intro-title">
        {title}
        <br />
        <span>{accent}</span>
      </h1>
      <p className="intro-copy">{copy}</p>
      <div className="terminal-line">
        <span>SESSION</span>
        <span className="terminal-value">
          {status}
          <span className="cursor" aria-hidden="true">
            _
          </span>
        </span>
      </div>
    </section>
  );
}
