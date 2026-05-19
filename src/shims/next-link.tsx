import { Link as TanStackLink } from "@tanstack/react-router";
import type { ComponentProps, ReactNode } from "react";

type NextLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
};

function tanStackTo(href: string): ComponentProps<typeof TanStackLink>["to"] {
  if (href.startsWith("/services/")) {
    const slug = href.slice("/services/".length);
    return "/services/$slug" as const;
  }
  if (href.startsWith("/service-areas/")) {
    const slug = href.slice("/service-areas/".length);
    return "/service-areas/$slug" as const;
  }
  return href as ComponentProps<typeof TanStackLink>["to"];
}

function tanStackParams(href: string): Record<string, string> | undefined {
  if (href.startsWith("/services/")) {
    return { slug: href.slice("/services/".length) };
  }
  if (href.startsWith("/service-areas/")) {
    return { slug: href.slice("/service-areas/".length) };
  }
  return undefined;
}

export default function Link({ href, className, children, onClick }: NextLinkProps) {
  const params = tanStackParams(href);
  const to = tanStackTo(href);

  if (params) {
    return (
      <TanStackLink to={to} params={params} className={className} onClick={onClick}>
        {children}
      </TanStackLink>
    );
  }

  return (
    <TanStackLink to={to} className={className} onClick={onClick}>
      {children}
    </TanStackLink>
  );
}
