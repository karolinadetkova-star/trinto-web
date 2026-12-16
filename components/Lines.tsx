import { Arrow, Icon, Kicker } from './ui';
import { lines } from '@/lib/content';

export default function Lines() {
  return (
    <section className="section alt" aria-labelledby="lines-title">
      <div className="wrap stack" style={{ paddingTop: 112, paddingBottom: 72, gap: 56 }}>
        <div className="split">
          <div className="stack" style={{ gap: 28 }}>
            <Kicker>{lines.kicker}</Kicker>
            <h2 id="lines-title" className="h2">{lines.titleA} <em>{lines.titleB}</em></h2>
          </div>
          <p className="lead">{lines.lead}</p>
        </div>

        {lines.items.map((line) => (
          <article key={line.id} id={line.id} className="line" style={{ scrollMarginTop: 'var(--header)' }}>
            <div className="split" style={{ gap: '24px 64px' }}>
              <div className="stack" style={{ gap: 14 }}>
                <p className="tag">{line.tag}</p>
                <h3 className="h3">{line.titleA} <em>{line.titleB}</em></h3>
              </div>
              <p className="lead" style={{ fontSize: 16, maxWidth: 480 }}>{line.intro}</p>
            </div>
            <div className="svc-grid">
              {line.services.map((s) => (
                <a key={s.title} href={`#${line.id}`} className="svc">
                  <Icon name={s.icon} />
                  <span>
                    <span className="svc-t">{s.title}</span>
                    <span className="svc-d">{s.text}</span>
                  </span>
                </a>
              ))}
            </div>
            <a href={`#${line.id}`} className="more">{line.more} <Arrow /></a>
          </article>
        ))}
      </div>
    </section>
  );
}
