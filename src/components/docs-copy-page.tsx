"use client"

import {
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  ExternalLinkIcon,
} from "lucide-react"

import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"
import { Button } from "@/registry/base-nova/ui/button"
import { ButtonGroup } from "@/registry/base-nova/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/base-nova/ui/dropdown-menu"

export function DocsCopyPage({
  page,
}: {
  page: string
  url?: string
}) {
  const { isCopied, copyToClipboard } = useCopyToClipboard()

  const prompt = encodeURIComponent(
    `Read and help me work with this documentation:\n\n${page}`
  )

  return (
    <ButtonGroup>
      <Button
        variant="secondary"
        size="sm"
        className="h-8 text-xs font-normal shadow-none md:h-7"
        onClick={() => copyToClipboard(page)}
      >
        {isCopied ? (
          <CheckIcon className="size-3.5" />
        ) : (
          <CopyIcon className="size-3.5" />
        )}
        Copy Page
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="secondary"
              size="icon-sm"
              className="size-8 shadow-none md:size-7"
              aria-label="Copy options"
            />
          }
        >
          <ChevronDownIcon className="size-3.5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem onClick={() => copyToClipboard(page)}>
            <CopyIcon className="size-3.5" />
            Copy as Markdown
          </DropdownMenuItem>
          <DropdownMenuItem
            render={
              <a
                href={`https://chatgpt.com/?hints=search&q=${prompt}`}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <ExternalLinkIcon className="size-3.5" />
            Open in ChatGPT
          </DropdownMenuItem>
          <DropdownMenuItem
            render={
              <a
                href={`https://claude.ai/new?q=${prompt}`}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <ExternalLinkIcon className="size-3.5" />
            Open in Claude
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  )
}
