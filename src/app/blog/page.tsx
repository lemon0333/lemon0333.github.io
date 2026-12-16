import { categories, getPosts } from "@/lib/content";
import BlogList from "./BlogList";

export const metadata = { title: "Blog" };

export default function Blog() {
  const posts = getPosts().map(({ html: _html, ...p }) => p);
  return (
    <div className="wrap">
      <header className="page-head">
        <p className="eyebrow">Blog</p>
        <h1 className="big-title" style={{ marginTop: 14 }}>Dev <em>notes</em></h1>
        <p className="desc">개발 기록, 트러블슈팅, 그리고 배운 것들.</p>
      </header>
      <section className="block" style={{ paddingTop: 40 }}>
        <BlogList posts={posts} categories={categories} />
      </section>
    </div>
  );
}
