import Link from "next/link";
import { profile } from "@/lib/content";

/** 터미널 프롬프트 형태의 섹션 헤더: hyunbin@cloud:~/path$ cmd */
export default function Prompt({
  cmd,
  cwd = "~",
  more,
  cursor = false,
  as: Tag = "h2",
}: {
  cmd: string;
  cwd?: string;
  more?: { href: string; label: string };
  cursor?: boolean;
  as?: "h1" | "h2" | "p";
}) {
  return (
    <Tag className="prompt">
      <span>
        <span className="user">{profile.handle}@{profile.host}</span>:<span className="cwd">{cwd}</span>$
      </span>
      <span className="cmd">
        {cmd}
        {cursor && <span className="cursor" aria-hidden="true" />}
      </span>
      {more && (
        <Link className="more" href={more.href}>
          {more.label} →
        </Link>
      )}
    </Tag>
  );
}
