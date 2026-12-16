import Prompt from "@/components/Prompt";
import { categories, getPosts } from "@/lib/content";
import BlogList from "./BlogList";

export const metadata = { title: "Blog" };

export default function Blog() {
  const posts = getPosts().map(({ html: _html, ...p }) => p);
  return (
    <>
      <header className="page-head">
        <Prompt as="p" cwd="~/blog" cmd="ls -t" />
        <h1>Blog</h1>
        <p className="desc">개발 기록, 트러블슈팅, 그리고 배운 것들.</p>
      </header>
      <section className="section">
        <BlogList posts={posts} categories={categories} />
      </section>
    </>
  );
}
