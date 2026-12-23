import { cn } from "@/lib/utils"
import type { PropRow } from "../docs-data"

export function DocsSectionHeading({
  id,
  as = "h2",
  children,
  className,
}: {
  id: string
  as?: "h2" | "h3"
  children: React.ReactNode
  className?: string
}) {
  const Tag = as
  return (
    <Tag
      id={id}
      className={cn(
        "scroll-mt-20 font-semibold tracking-tight text-foreground",
        as === "h2"
          ? "mt-10 border-b border-border/60 pb-2 text-xl"
          : "mt-7 text-base",
        className
      )}
    >
      <a href={`#${id}`} className="hover:underline underline-offset-4">
        {children}
      </a>
    </Tag>
  )
}

export function PropsTable({ rows }: { rows: PropRow[] }) {
  return (
    <div className="my-4 overflow-x-auto rounded-lg border border-border">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/40 text-xs font-medium text-muted-foreground">
            <th className="px-3.5 py-2.5">Prop</th>
            <th className="px-3.5 py-2.5">Type</th>
            <th className="px-3.5 py-2.5">Default</th>
            <th className="px-3.5 py-2.5">Description</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => (
            <tr key={row.name} className="align-top transition-colors hover:bg-muted/20">
              <td className="px-3.5 py-2.5 font-mono text-xs font-medium whitespace-nowrap text-foreground">
                <code>{row.name}</code>
                {row.required && (
                  <span className="ml-1 text-destructive" title="Required">
                    *
                  </span>
                )}
              </td>
              <td className="px-3.5 py-2.5 font-mono text-[11px] text-foreground/85">
                <code className="rounded bg-muted px-1.5 py-0.5">{row.type}</code>
              </td>
              <td className="px-3.5 py-2.5 font-mono text-xs whitespace-nowrap text-muted-foreground">
                {row.defaultValue ?? "—"}
              </td>
              <td className="px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
                {row.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
