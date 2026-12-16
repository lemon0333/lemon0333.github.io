import Link from "next/link";
import WorkCard from "@/components/WorkCard";
import PostCard from "@/components/PostCard";
import AboutResume from "@/components/AboutResume";
import { ArrowRight, GitHubIcon, MailIcon } from "@/components/Icons";
import { categoryLabel, getAbout, getPosts, getProfile, getProjects } from "@/lib/content";
import { href, t, type Lang } from "@/lib/i18n";

export default function HomeView({ lang }: { lang: Lang }) {
  const profile = getProfile(lang);
  const about = getAbout(lang);
  const d = t(lang);
  const featured = getProjects(lang).filter((p) => p.featured).slice(0, 6);
  const posts = getPosts().slice(0, 3).map(({ html: _h, ...p }) => p);
  const [l1, ...rest] = profile.headline.split("\n");

  return (
    <>
      <div className="wrap">
        <section className="hero">
          <div>
            <span className="status rise"><span className="dot" />{profile.status}</span>
            <p className="name rise d1"><b>{lang === "en" ? profile.name : profile.kr}</b> · {profile.tagline}</p>
            <h1 className="rise d1">
              {l1}
              {"\n"}
              <span className="g">{rest.join("\n")}</span>
            </h1>
            <p className="lead rise d2">{profile.bio}</p>
            <div className="actions rise d3">
              <Link className="btn" href={href(lang, "/projects/")}>{d.hero.projects} <ArrowRight /></Link>
              <a className="btn line" href={profile.github} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a>
              <a className="btn line" href={`mailto:${profile.email}`}><MailIcon /> Email</a>
            </div>
          </div>
          <div className="term rise d2" aria-hidden="true">
            <div className="term-bar"><i /><i /><i /><span>~/hyunbin — zsh</span></div>
            <div className="term-body">
              <div><span className="p">❯</span> whoami</div>
              <div className="c"># {profile.tagline}</div>
              <div><span className="p">❯</span> kubectl get skills -o wide</div>
              <div><span className="k">NAME</span>{"            "}<span className="k">STATUS</span></div>
              {profile.hashtags.slice(0, 5).map((h) => (
                <div key={h}>{h.toLowerCase().replace(/\s+/g, "-").padEnd(16, " ")}<span className="ok">Running</span></div>
              ))}
              <div><span className="p">❯</span> <span className="caret" /></div>
            </div>
          </div>
        </section>

        <div className="statbar rise d3">
          {about.stats.map((s) => (
            <div key={s.label}>
              <div className="v">{s.value}</div>
              <div className="l">{s.label}</div>
            </div>
          ))}
        </div>

        <section className="block">
          <p className="eyebrow">{about.focus.eyebrow}</p>
          <h2 className="sec-title">{about.focus.title}</h2>
          <p className="sec-desc">{about.focus.desc}</p>
          <div className="focus-grid">
            {about.focus.items.map((f) => (
              <div className="focus" key={f.title}>
                <div className="ic" aria-hidden="true">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="block" id="projects">
          <div className="sec-head">
            <div>
              <p className="eyebrow">{d.projects.eyebrow}</p>
              <h2 className="sec-title">{d.projects.homeTitle}</h2>
            </div>
            <Link className="arrow-link" href={href(lang, "/projects/")}>{d.projects.all} <ArrowRight /></Link>
          </div>
          <div className="work-grid">
            {featured.map((p) => (
              <WorkCard key={p.slug} p={p} lang={lang} />
            ))}
          </div>
        </section>
      </div>

      <AboutResume lang={lang} />

      <section className="wrap block">
        <div className="sec-head">
          <div>
            <p className="eyebrow">{d.blog.eyebrow}</p>
            <h2 className="sec-title">{d.blog.homeTitle}</h2>
          </div>
          <Link className="arrow-link" href={href(lang, "/blog/")}>{d.blog.all} <ArrowRight /></Link>
        </div>
        {posts.length ? (
          <div className="post-grid">
            {posts.map((p) => (
              <PostCard key={p.slug} p={p} readLabel={d.blog.read} catName={categoryLabel(p.category, lang)} />
            ))}
          </div>
        ) : (
          <p className="empty">{d.blog.empty}</p>
        )}
      </section>
    </>
  );
}
