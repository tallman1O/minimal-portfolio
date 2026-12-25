import Image from "next/image";
import type { ReactNode } from "react";
import { FaGithub } from "react-icons/fa6";

const MONKEYTYPE_ICON_URL =
  "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/monkeytype.svg";

export function GraphProfileLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="focus-ring rounded-md text-foreground transition-opacity hover:opacity-70"
    >
      {children}
    </a>
  );
}

export function GithubProfileLink({ href }: { href: string }) {
  return (
    <GraphProfileLink href={href} label="Open GitHub profile">
      <FaGithub className="size-7" aria-hidden />
    </GraphProfileLink>
  );
}

export function MonkeytypeProfileLink({ href }: { href: string }) {
  return (
    <GraphProfileLink href={href} label="Open Monkeytype profile">
      <Image
        src={MONKEYTYPE_ICON_URL}
        alt=""
        width={48}
        height={28}
        className="h-7 w-auto"
      />
    </GraphProfileLink>
  );
}
