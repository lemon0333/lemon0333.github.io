import BlogList from "@/components/BlogList";
import { categories, getPosts } from "@/lib/content";
import { t, type Lang } from "@/lib/i18n";

export default function BlogView({ lang }: { lang: Lang }) {
  const d = t(lang).blog;
  const posts = getPosts().map(({ html: _html, ...p }) => p);
  return (
    <div className="wrap">
      <header className="page-head">
        <p className="eyebrow">{d.eyebrow}</p>
        <h1>{d.title}</h1>
        <p className="sec-desc">{d.desc}</p>
        {d.note && <p className="tag lemon" style={{ display: "inline-block", marginTop: 14 }}>{d.note}</p>}
      </header>
      <section className="block" style={{ paddingTop: 40 }}>
        <BlogList
          posts={posts}
          categories={categories.map((c) => ({ id: c.id, name: c.label[lang] }))}
          readLabel={d.read}
          emptyLabel={d.emptyCat}
          allLabel={d.allCat}
          moreLabel={d.more}
        />
      </section>
    </div>
  );
}
