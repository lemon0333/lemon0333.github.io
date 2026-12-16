import Prompt from "@/components/Prompt";
import { about, profile } from "@/lib/content";

export const metadata = { title: "About" };

export default function About() {
  return (
    <>
      <header className="page-head">
        <Prompt as="p" cmd="cat about.md" />
        <h1>{profile.kr} · {profile.name}</h1>
        <p className="desc">{profile.bio}</p>
        <div className="meta-line">
          <span>{profile.location}</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </header>

      <section className="section">
        <Prompt cmd="cat experience.log" />
        <div className="rows">
          {about.experience.map((e) => (
            <div className="row" key={e.org + e.period}>
              <div>
                <div className="t">{e.org} <span className="s">· {e.role}</span></div>
                <ul className="term-list" style={{ marginTop: 6 }}>
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <span className="d">{e.period}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <Prompt cmd="cat skills.yml" />
        <div className="skills">
          {about.skills.map((s) => (
            <div className="skill-row" key={s.group}>
              <span className="g">{s.group}</span>
              <div className="chips">
                {s.items.map((i) => (
                  <span className="chip" key={i}>{i}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <Prompt cmd="git log --oneline oss/" />
        <div className="oss">
          {about.oss.map((o) => (
            <div className="oss-item" key={o.name}>
              <span className="count">+{o.count} PR</span>
              <div>
                <span className="n">{o.name}</span>
                <p>{o.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <Prompt cmd="ls certs/" />
        <div className="chips">
          {about.certs.map((c) => (
            <span className="chip accent" key={c}>{c}</span>
          ))}
        </div>
      </section>

      <section className="section">
        <Prompt cmd="ls awards/ activities/ education/" />
        <div className="rows">
          {[...about.awards, ...about.activities, ...about.education].map((a) => (
            <div className="row" key={a.title}>
              <span className="t">{a.title}</span>
              <span className="d">{a.date}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
