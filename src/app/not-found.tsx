import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap page-head" style={{ minHeight: "50vh" }}>
      <p className="eyebrow">Error</p>
      <h1 className="big-title" style={{ marginTop: 14 }}>404 <em>not found</em></h1>
      <p className="desc">찾으시는 페이지가 없어요.</p>
      <Link className="pill-btn" href="/" style={{ marginTop: 24 }}>홈으로</Link>
    </div>
  );
}
