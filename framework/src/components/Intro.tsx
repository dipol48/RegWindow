interface IntroProps {
  onFillDemo: () => void;
  authenticated?: boolean;
}

export function Intro({ onFillDemo, authenticated = false }: IntroProps) {
  return (
    <section className="intro" aria-labelledby="intro-title">
      <p className="eyebrow">УЧЕБНЫЙ ПРОЕКТ · ДОСТУП БЕЗ ЛИШНЕГО ШУМА</p>
      <h1 id="intro-title">
        Твой доступ.
        <br />
        <span>Твои правила.</span>
      </h1>
      <p className="intro-copy">
        Небольшая форма с продуманными состояниями: от первого символа до успешного входа. Работает
        с клавиатурой, на телефоне и без анимации.
      </p>
      <div className="terminal-line" aria-label="Состояние демонстрационной системы">
        <span>SESSION</span>
        <span className="terminal-value">
          {authenticated ? "ONLINE" : "READY"}
          <span className="cursor" aria-hidden="true">
            _
          </span>
        </span>
      </div>
      <button className="demo-credentials" type="button" onClick={onFillDemo}>
        <span>Заполнить демо-данные</span>
        <code>demo@regwindow.ru · Neon2026!</code>
      </button>
    </section>
  );
}
