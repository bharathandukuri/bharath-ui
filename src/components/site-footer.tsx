import Link from "next/link"

import { siteConfig } from "@/lib/config"

export function SiteFooter() {
  return (
    <footer className="py-6">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center justify-between gap-2 px-6 sm:flex-row">
        <p className="text-muted-foreground text-xs sm:text-sm">
          Built by{" "}
          <Link
            href={siteConfig.author.url}
            target="_blank"
            rel="noreferrer"
            className="text-foreground font-medium underline underline-offset-4"
          >
            {siteConfig.author.name}
          </Link>
          .
        </p>
        <p className="text-muted-foreground text-xs sm:text-sm">
          Styled with{" "}
          <a
            href="https://ui.shadcn.com"
            target="_blank"
            rel="noreferrer"
            className="text-foreground font-medium underline underline-offset-4"
          >
            shadcn/ui
          </a>
          .
        </p>
      </div>
    </footer>
  )
}
