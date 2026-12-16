// 예전 /portfolio 주소 호환: /projects 로 이동
export const metadata = { title: "Projects", robots: { index: false } };

export default function Portfolio() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/projects/" />
      <p className="empty">
        moved → <a href="/projects/">/projects</a>
      </p>
    </>
  );
}
