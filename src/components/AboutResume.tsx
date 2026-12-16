import { about, profile } from "@/lib/content";

export default function AboutResume() {
  return (
    <>
      <section className="wrap block" id="about">
        <div className="about">
          <div className="about-photo">
            {profile.avatar && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.avatar} alt={`${profile.kr} 사진`} />
            )}
            <span className="hello">Hello,</span>
            <span className="im">I’m {profile.kr}</span>
            {!profile.avatar && <span className="glyph" aria-hidden="true">{"{ }"}</span>}
            {!profile.avatar && (
              <div className="stack-lines" aria-hidden="true">
                TypeScript · Python · Go · Java<br />AWS · Kubernetes · Argo CD
              </div>
            )}
          </div>
          <div>
            <p className="eyebrow blue">About me</p>
            <h2>{profile.aboutTitle}</h2>
            {profile.intro.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <div className="stats">
              {about.stats.map((s) => (
                <div className="stat" key={s.label}>
                  <div className="v">{s.value}</div>
                  <div className="l">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="resume-wrap" id="resume">
        <div className="wrap">
          <h2 className="big-title">Resume <em>&amp; skills</em></h2>
          <div className="resume">
            <div className="col">
              <div>
                <h3>Experience</h3>
                {about.experience.map((e) => (
                  <div className="r-row" key={e.org}>
                    <span className="when">{e.period}</span>
                    <div className="what">
                      {e.org}
                      <small>{e.role}</small>
                      <ul>
                        {e.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </div>
                    <span className="note">{e.note}</span>
                  </div>
                ))}
              </div>
              <div>
                <h3>Open Source</h3>
                {about.oss.map((o) => (
                  <div className="r-row oss-row" key={o.name}>
                    <span className="when">{o.name}</span>
                    <div className="what"><small>{o.desc}</small></div>
                    <span className="count">+{o.count} PR</span>
                  </div>
                ))}
              </div>
              <div>
                <h3>Activities &amp; Awards</h3>
                {[...about.awards, ...about.activities].map((a) => (
                  <div className="r-row" key={a.title}>
                    <span className="when" style={{ fontSize: 18 }}>{a.date}</span>
                    <div className="what" style={{ fontWeight: 600 }}>{a.title}</div>
                    <span />
                  </div>
                ))}
              </div>
            </div>
            <aside className="side">
              {about.skills.map((s, i) => (
                <div key={s.group}>
                  <h4>{s.group}</h4>
                  <div className="tags">
                    {s.items.map((it) => (
                      <span key={it} className={`tag ${i === 0 ? "fill" : ""}`}>{it}</span>
                    ))}
                  </div>
                </div>
              ))}
              <div>
                <h4>Certifications</h4>
                <div className="tags">
                  {about.certs.map((c) => (
                    <span key={c} className="tag fill">{c}</span>
                  ))}
                </div>
              </div>
              <div>
                <h4>Education</h4>
                {about.education.map((e) => (
                  <div className="edu-card" key={e.title}>
                    <span className="tag sm white">{e.date}</span>
                    <div className="t">{e.title}</div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

    </>
  );
}
