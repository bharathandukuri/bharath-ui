import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/base-nova/ui/table"

export interface ApiProp {
  name: string
  type: string
  default?: string
  description: string
  required?: boolean
}

export function ApiRefTable({ props }: { props: ApiProp[] }) {
  return (
    <div className="my-6 overflow-x-auto rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Prop</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Default</TableHead>
            <TableHead>Description</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {props.map((prop) => (
            <TableRow key={prop.name}>
              <TableCell className="font-mono text-xs font-medium">
                {prop.name}
                {prop.required && (
                  <span className="text-destructive ml-1" title="Required">
                    *
                  </span>
                )}
              </TableCell>
              <TableCell className="text-muted-foreground font-mono text-xs">
                {prop.type}
              </TableCell>
              <TableCell className="text-muted-foreground font-mono text-xs">
                {prop.default ?? "—"}
              </TableCell>
              <TableCell className="text-sm">{prop.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
