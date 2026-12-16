import Link from "next/link";
import Prompt from "@/components/Prompt";

export default function NotFound() {
  return (
    <section className="page-head">
      <Prompt as="p" cmd="cd ./this-page" />
      <h1>404</h1>
      <p className="desc mono">bash: cd: this-page: No such file or directory</p>
      <div className="links">
        <Link className="btn" href="/">cd ~</Link>
      </div>
    </section>
  );
}
