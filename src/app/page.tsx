import Link from "next/link";
import WorkGrid from "@/components/WorkGrid";
import PostCard from "@/components/PostCard";
import AboutResume from "@/components/AboutResume";
import { ArrowDownRight, ArrowRight } from "@/components/Icons";
import { about, getPosts, getProjects, profile } from "@/lib/content";

const SHAPES = ["s-blob", "s-circle", "s-star", "s-oct", "s-hex", "s-round", "s-star", "s-circle", "s-blob", "s-oct"];
const COLORS = ["c-white", "c-dark", "c-soft", "c-dark", "c-soft", "c-white", "c-lemon", "c-white", "c-dark", "c-soft"];
const SIZES = [150, 132, 128, 112, 128, 140, 136, 126, 134, 112];
const ROT = [-14, 8, 22, -18, 12, -24, 16, -8, 20, -12];

function Badge({ text }: { text: string }) {
  return (
    <div className="badge" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <path id="circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text fontSize="10" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          <textPath href="#circle" textLength="286" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <span className="star">✱</span>
    </div>
  );
}

export default function Home() {
  const projects = getProjects();
  const posts = getPosts().slice(0, 3).map(({ html: _h, ...p }) => p);
  const marquee = [...profile.marquee, ...profile.marquee];
  const items = about.services.items.slice(0, 10);

  return (
    <>
      <div className="wrap">
        <section className="hero">
          <div>
            <p className="eyebrow rise">{profile.eyebrow}</p>
            <h1 className="rise d1">
              <span className="top">{profile.headlineTop}</span>
              <span className="big">{profile.headlineBig}</span>
            </h1>
            <div className="rule rise d2" />
            <p className="lead rise d2">{profile.bio}</p>
            <ArrowDownRight className="arrow rise d3" />
            <div className="tags rise d3">
              {profile.hashtags.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
          </div>
          <div className="hero-card rise d2" aria-label="소개 카드">
            <Badge text={profile.badge} />
            <div className="mono-big">
              HB<span style={{ color: "var(--lemon)" }}>.</span>
            </div>
            <div className="term" aria-hidden="true">
              <div><span className="p">$</span> whoami</div>
              <div className="dim">{profile.handle} — {profile.tagline}</div>
              <div><span className="p">$</span> kubectl get skills</div>
              <div><span className="ok">●</span> ai-agent&nbsp;&nbsp;<span className="ok">●</span> rag&nbsp;&nbsp;<span className="ok">●</span> gitops&nbsp;&nbsp;<span className="ok">●</span> otel</div>
            </div>
            <div className="bar" />
          </div>
        </section>
      </div>

      <div className="band-clip" aria-hidden="true"><div className="band">
        <div className="band-track">
          {marquee.map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      </div></div>

      <section className="services">
        <div className="wrap">
          <div className="services-head">
            <h2>
              {about.services.title.split(" ")[0]} {about.services.title.split(" ")[1]}
              <em>{about.services.title.split(" ").slice(2).join(" ") || "build"}</em>
            </h2>
            <div>
              <p>{about.services.desc}</p>
              <a className="pill-btn light" href={`mailto:${profile.email}`}>CONTACT</a>
            </div>
          </div>
          <div className="stickers" aria-label="기술 키워드">
            {items.map((it, i) => (
              <span
                key={it}
                className={`sticker ${SHAPES[i]} ${COLORS[i]}${it.length > 10 ? " long" : ""}`}
                style={{
                  left: `${(i * 100) / items.length - 1}%`,
                  width: SIZES[i],
                  height: SIZES[i],
                  transform: `rotate(${ROT[i]}deg)`,
                  bottom: i % 2 ? -26 : 18,
                }}
              >
                {it}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap block" id="work">
        <div className="block-head">
          <div>
            <h2 className="big-title">Selected <em>work</em></h2>
            <div className="block-sub">
              <span className="tag sm fill">{projects.length}</span> 실무 · 오픈소스 · 개인 프로젝트에서 직접 설계하고 끝까지 운영한 작업들입니다.
            </div>
          </div>
        </div>
        <WorkGrid projects={projects} />
      </section>

      <AboutResume />

      <section className="wrap block">
        <div className="block-head">
          <h2 className="big-title">Latest <em>notes</em></h2>
          <Link className="pill-btn ghost" href="/blog/">블로그 전체 보기 <ArrowRight /></Link>
        </div>
        {posts.length ? (
          <div className="post-grid">
            {posts.map((p) => (
              <PostCard key={p.slug} p={p} />
            ))}
          </div>
        ) : (
          <p className="empty">아직 글이 없습니다.</p>
        )}
      </section>
    </>
  );
}
