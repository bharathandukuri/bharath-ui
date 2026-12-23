import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { siteConfig } from "@/lib/config"
import { Button } from "@/registry/base-nova/ui/button"

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="flex flex-1 items-center">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col items-start gap-4 px-6 py-16 md:py-24">
          <h1 className="max-w-2xl text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {siteConfig.name}
          </h1>
          <p className="text-muted-foreground max-w-xl text-base text-balance sm:text-lg">
            {siteConfig.description}
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <Button nativeButton={false} render={<Link href="/docs" />}>
              Get Started
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/docs/components" />}
            >
              Components
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
