import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { findNeighbour } from "fumadocs-core/page-tree"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { DocsCopyPage } from "@/components/docs-copy-page"
import { DocsTableOfContents } from "@/components/docs-toc"
import { siteConfig } from "@/lib/config"
import { getLLMText, source } from "@/lib/source"
import { mdxComponents } from "@/mdx-components"
import { Button } from "@/registry/base-nova/ui/button"

export const dynamic = "force-static"

export function generateStaticParams() {
  return source.generateParams()
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>
}): Promise<Metadata> {
  const params = await props.params
  const page = source.getPage(params.slug)

  if (!page) {
    notFound()
  }

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      title: page.data.title,
      description: page.data.description,
      type: "article",
      url: `${siteConfig.url}${page.url}`,
    },
  }
}

export default async function DocsPage(props: {
  params: Promise<{ slug?: string[] }>
}) {
  const params = await props.params
  const page = source.getPage(params.slug)

  if (!page) {
    notFound()
  }

  const doc = page.data
  const MDX = doc.body
  const neighbours = findNeighbour(source.pageTree, page.url)
  const raw = await getLLMText(page)

  return (
    <div
      data-slot="docs"
      className="xl:grid xl:grid-cols-[minmax(0,1fr)_220px] xl:gap-8"
    >
      <article className="mx-auto flex w-full max-w-[44rem] min-w-0 flex-col gap-8 py-6 lg:px-4 lg:py-8 xl:px-0">
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <h1 className="scroll-m-20 text-3xl font-semibold tracking-tight">
              {doc.title}
            </h1>
            <div className="flex shrink-0 items-center gap-1.5 sm:pt-0.5">
              <DocsCopyPage page={raw} url={page.url} />
              {neighbours.previous && (
                <Button
                  variant="secondary"
                  size="icon"
                  className="size-7 shadow-none"
                  nativeButton={false}
                  render={<Link href={neighbours.previous.url} />}
                >
                  <ArrowLeftIcon className="size-3.5" />
                  <span className="sr-only">Previous</span>
                </Button>
              )}
              {neighbours.next && (
                <Button
                  variant="secondary"
                  size="icon"
                  className="size-7 shadow-none"
                  nativeButton={false}
                  render={<Link href={neighbours.next.url} />}
                >
                  <span className="sr-only">Next</span>
                  <ArrowRightIcon className="size-3.5" />
                </Button>
              )}
            </div>
          </div>
          {doc.description && (
            <p className="text-muted-foreground max-w-2xl text-base text-balance">
              {doc.description}
            </p>
          )}
        </div>

        <div className="docs-prose w-full min-w-0 flex-1">
          <MDX components={mdxComponents} />
        </div>

        <div className="flex items-center justify-between border-t pt-6">
          {neighbours.previous ? (
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href={neighbours.previous.url} />}
            >
              <ArrowLeftIcon className="size-3.5" />
              {neighbours.previous.name}
            </Button>
          ) : (
            <span />
          )}
          {neighbours.next && (
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href={neighbours.next.url} />}
            >
              {neighbours.next.name}
              <ArrowRightIcon className="size-3.5" />
            </Button>
          )}
        </div>
      </article>

      <aside className="no-scrollbar sticky top-14 hidden h-[calc(100svh-3.5rem)] overflow-y-auto py-6 lg:py-8 xl:block">
        {doc.toc?.length ? <DocsTableOfContents toc={doc.toc} /> : null}
      </aside>
    </div>
  )
}
