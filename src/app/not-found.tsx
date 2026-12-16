import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap page-head" style={{ minHeight: "50vh" }}>
      <p className="eyebrow">Error</p>
      <h1>404</h1>
      <p className="sec-desc">찾으시는 페이지가 없어요.</p>
      <Link className="btn" href="/" style={{ marginTop: 24 }}>홈으로</Link>
    </div>
  );
}
