import AboutResume from "@/components/AboutResume";

export const metadata = { title: "About" };

export default function About() {
  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow">About</p>
        <h1 className="big-title" style={{ marginTop: 14 }}>About <em>me</em></h1>
      </div>
      <AboutResume />
    </>
  );
}
