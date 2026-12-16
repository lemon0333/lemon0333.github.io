import Prompt from "@/components/Prompt";
import ProjectCard from "@/components/ProjectCard";
import PostItem from "@/components/PostItem";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import { about, getPosts, getProjects, profile } from "@/lib/content";

export default function Home() {
  const featured = getProjects().filter((p) => p.featured).slice(0, 4);
  const posts = getPosts().slice(0, 3);

  return (
    <>
      <section className="hero">
        <div>
          <div className="fade">
            <Prompt as="p" cmd="whoami" cursor />
          </div>
          <h1 className="fade d1">
            {profile.name}
            <span className="kr">{profile.kr}</span>
          </h1>
          <p className="role fade d1">{profile.tagline}</p>
          <p className="bio fade d2">{profile.bio}</p>
          <div className="chips fade d2">
            {profile.focus.map((f) => (
              <span className="chip accent" key={f}>{f}</span>
            ))}
          </div>
          <div className="links fade d3">
            <a className="btn primary" href={`mailto:${profile.email}`}><MailIcon /> Contact</a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a>
          </div>
        </div>
        <div className="avatar fade" aria-hidden={!profile.avatar}>
          {profile.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.avatar} alt={`${profile.kr} 프로필 사진`} />
          ) : (
            "🍋"
          )}
        </div>
      </section>

      <section className="section">
        <Prompt cmd="cat currently.txt" />
        <ul className="term-list">
          {profile.currently.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <Prompt cmd="wc -l achievements/*" />
        <div className="stats">
          {about.stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="v">{s.value}</div>
              <div className="l">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <Prompt cmd="ls projects/ --featured" more={{ href: "/projects/", label: "all" }} />
        <div className="grid">
          {featured.map((p) => (
            <ProjectCard key={p.slug} p={p} />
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
        <Prompt cmd="tail -n 3 blog/" more={{ href: "/blog/", label: "more" }} />
        {posts.length ? (
          <div className="posts">
            {posts.map(({ html: _html, ...p }) => (
              <PostItem key={p.slug} p={p} />
            ))}
          </div>
        ) : (
          <p className="empty">tail: blog/: 아직 글이 없습니다</p>
        )}
      </section>

      <section className="section">
        <Prompt cmd="ls awards/ activities/" />
        <div className="rows">
          {[...about.awards, ...about.activities].map((a) => (
            <div className="row" key={a.title}>
              <span className="t">{a.title}</span>
              <span className="d">{a.date}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <Prompt cmd="cat education.md" />
        <div className="rows">
          {about.education.map((a) => (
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
