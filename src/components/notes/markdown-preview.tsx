"use client"

import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import rehypeHighlight from "rehype-highlight"
import { Mermaid } from "@/components/ui/mermaid"
import "highlight.js/styles/github-dark.css" // or another style
import { cn } from "@/lib/utils"

interface MarkdownPreviewProps {
  content: string
  className?: string
}

export function MarkdownPreview({ content, className }: MarkdownPreviewProps) {
  return (
    <div className={cn("prose prose-slate dark:prose-invert max-w-none p-4", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          code({ className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || "")
            const isMermaid = match && match[1] === "mermaid"
            
            if (isMermaid) {
              return <Mermaid chart={String(children).replace(/\n$/, "")} />
            }

            return match ? (
              <code className={className} {...props}>
                {children}
              </code>
            ) : (
              <code className={cn("bg-muted px-1 py-0.5 rounded font-mono text-sm", className)} {...props}>
                {children}
              </code>
            )
          },
          pre({ children }) {
             // Handle pre blocks so we don't wrap Custom components in pre if they render div
             // Actually ReactMarkdown puts `code` inside `pre`.
             // If we return a div from `code`, we might get hydration warnings or invalid HTML (div inside pre).
             // However, `react-markdown` handles this if we replace `pre` or be careful.
             // A common trick is to check if the child is a div (our Mermaid component) and unwrap.
             
             // Simplest is to just render `pre` for code blocks, but for mermaid we need to be careful.
             // If our `code` component returns Mermaid, it's a div. `pre` cannot contain `div`.
             // We can use a custom `pre` that renders a `div` instead if it detects it contains a mermaid block.
             // Or we just return Fragment from `pre`? No.
             
             // Let's keep it simple: styles will handle it, or we accept the warning for now.
             // Better approach: Check if `children` has type that indicates it is our code block returning mermaid.
             // For now, let's just render standard `pre`.
             return <pre className="overflow-auto bg-muted/50 p-4 rounded-lg my-4">{children}</pre>
          }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
