import NextLink from "next/link";
import { withSlash } from "@/lib/routes";

/**
 * Use this instead of next/link. next.config.ts sets skipTrailingSlashRedirect,
 * which also stops next/link from adding the trailing slash. This puts it back,
 * so internal links go straight to the page instead of through a redirect.
 */
export default function Link({ href, ...props }: React.ComponentProps<typeof NextLink>) {
  return <NextLink href={typeof href === "string" && href.startsWith("/") ? withSlash(href) : href} {...props} />;
}
