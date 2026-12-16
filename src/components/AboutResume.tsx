import { getAbout, getProfile } from "@/lib/content";
import { t, type Lang } from "@/lib/i18n";

const J = (k: string, v: string) => (
  <>
    {"  "}<span className="k">&quot;{k}&quot;</span><span className="pn">: </span><span className="s">&quot;{v}&quot;</span><span className="pn">,</span>{"\n"}
  </>
);

const JA = (k: string, items: string[], last = false) => (
  <>
    {"  "}<span className="k">&quot;{k}&quot;</span><span className="pn">: [</span>{"\n"}
    {items.map((it, i) => (
      <span key={it}>{"    "}<span className="s">&quot;{it}&quot;</span><span className="pn">{i < items.length - 1 ? "," : ""}</span>{"\n"}</span>
    ))}
    {"  "}<span className="pn">]{last ? "" : ","}</span>{"\n"}
  </>
);

export default function AboutResume({ lang = "ko" }: { lang?: Lang }) {
  const profile = getProfile(lang);
  const about = getAbout(lang);
  const d = t(lang).about;
  return (
    <>
      <section className="wrap block" id="about">
        <div className="about">
          <div>
            <p className="eyebrow">{d.eyebrow}</p>
            <h2>{profile.aboutTitle}</h2>
            {profile.intro.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <div className="json-card" aria-label="프로필 요약">
            <div className="json-bar"><span className="file">profile.json</span><span className="lang">JSON</span></div>
            <pre>
              <code>
                <span className="pn">{"{"}</span>{"\n"}
                {J("name", `${profile.kr} (${profile.name})`)}
                {J("role", profile.tagline)}
                {J("location", profile.location)}
                {J("education", about.education[0]?.title ?? "")}
                {JA("focus", profile.hashtags.slice(0, 4))}
                {JA("now", profile.currently, true)}
                <span className="pn">{"}"}</span>
              </code>
            </pre>
            <div className="json-foot">
              {about.certs.map((c) => (
                <span key={c} className="tag sm lemon">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap block" id="resume">
        <p className="eyebrow">{d.resume}</p>
        <h2 className="sec-title">{d.resumeTitle}</h2>
        <div className="resume">
          <div>
            <div className="r-group">
              <h3>{d.experience}</h3>
              {about.experience.map((e) => (
                <div className="r-item" key={e.org}>
                  <span className="when">{e.period}</span>
                  <div className="what">
                    {e.org}
                    <small>{e.role}</small>
                    {e.note && <span className="tag sm">{e.note}</span>}
                    <ul>
                      {e.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            <div className="r-group">
              <h3>{d.oss}</h3>
              {about.oss.map((o) => (
                <div className="r-item" key={o.name}>
                  <span className="when">+{o.count} {d.prs}</span>
                  <div className="what">
                    {o.name}
                    <div className="desc">{o.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="r-group">
              <h3>{d.activities}</h3>
              {[...about.awards, ...about.activities].map((a) => (
                <div className="r-item" key={a.title}>
                  <span className="when">{a.date}</span>
                  <div className="what" style={{ fontWeight: 600 }}>{a.title}</div>
                </div>
              ))}
            </div>
          </div>
          <aside className="side">
            <div className="side-card">
              <h4>{d.skills}</h4>
              {about.skills.map((s) => (
                <div className="grp" key={s.group}>
                  <b>{s.group}</b>
                  <div className="tags">
                    {s.items.map((it) => (
                      <span key={it} className="tag sm">{it}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="side-card">
              <h4>{d.certs}</h4>
              <div className="tags">
                {about.certs.map((c) => (
                  <span key={c} className="tag sm green">{c}</span>
                ))}
              </div>
            </div>
            <div className="side-card">
              <h4>{d.education}</h4>
              {about.education.map((e) => (
                <div className="edu" key={e.title}>
                  <div className="d">{e.date}</div>
                  <div className="t">{e.title}</div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
