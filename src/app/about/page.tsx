import AboutResume from "@/components/AboutResume";

export const metadata = { title: "About" };

export default function About() {
  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow">About</p>
        <h1>소개</h1>
      </div>
      <AboutResume />
    </>
  );
}
