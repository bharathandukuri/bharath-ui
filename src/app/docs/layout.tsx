import { DocsSidebar } from "@/components/docs-sidebar"
import { source } from "@/lib/source"

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto w-full max-w-[1600px] flex-1 px-6 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[240px_minmax(0,1fr)]">
      <DocsSidebar tree={source.pageTree} />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}
