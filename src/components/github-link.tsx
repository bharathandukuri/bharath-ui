import Link from "next/link"

import { Icons } from "@/components/icons"
import { siteConfig } from "@/lib/config"
import { Button } from "@/registry/base-nova/ui/button"

export function GitHubLink() {
  return (
    <Button
      size="icon"
      variant="ghost"
      className="size-8"
      nativeButton={false}
      render={
        <Link
          href={siteConfig.links.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub repository"
        />
      }
    >
      <Icons.gitHub className="size-4" />
    </Button>
  )
}
