import { PROJECTS, LINKS } from '../data.js';
import { Rv, Ext, Nx } from '../ui.jsx';

export default function Projects() {
  return (
    <section id="projects">
      <Rv as="h2">Things I’ve built</Rv>
      <Rv as="p" className="sub">
        Three full-stack apps, each with login, a REST API and a live demo.
      </Rv>
      <div id="plist">
        {PROJECTS.map((p) => (
          <Rv as="article" className="proj" key={p.n}>
            <div className="pv" style={{ background: p.c }}>
              <div className="mini">
                {Array.from({ length: 98 }, (_, i) => (
                  <u key={i} />
                ))}
              </div>
              <h3>{p.n}</h3>
            </div>
            <div className="pb">
              <ul>
                {p.b.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <div className="stack">
                {p.s.map((x) => (
                  <em key={x}>{x}</em>
                ))}
              </div>
              <div className="links">
                <Ext href={p.live}>Try it live</Ext>
                <Ext href={p.repo}>GitHub</Ext>
              </div>
            </div>
            <details className="cs">
              <summary>Read the case study</summary>
              <div className="cb">
                {p.cs.map(([h, t]) => (
                  <div key={h}>
                    <h4>{h}</h4>
                    <p>{t}</p>
                  </div>
                ))}
              </div>
            </details>
          </Rv>
        ))}
      </div>
      <Rv as="p">
        <Ext className="btn" href={LINKS.moreProjects}>
          More projects on GitHub
        </Ext>
      </Rv>
      <Nx to="design">Next: how those apps work inside</Nx>
    </section>
  );
}
