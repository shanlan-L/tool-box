"use client"

import mermaid from "mermaid"
import { useEffect, useState, useId } from "react"

mermaid.initialize({
  startOnLoad: false,
  theme: "neutral",
  securityLevel: "loose",
  fontFamily: "var(--font-geist-sans)",
})

export function Mermaid({ chart }: { chart: string }) {
  const id = useId().replace(/:/g, "")
  const [svg, setSvg] = useState("")
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!chart) return

    const renderParams = `mermaid-${id}-${Date.now()}`
    
    mermaid.parse(chart)
        .then(() => {
             mermaid.render(renderParams, chart)
                .then(({ svg }) => {
                    setSvg(svg)
                    setError(null)
                })
        })
        .catch((e) => {
            console.error("Mermaid parsing error:", e)
            setError("Invalid Mermaid Syntax")
        })
  }, [chart, id])

  if (error) {
    return <div className="p-2 text-red-500 text-sm border border-red-200 rounded bg-red-50">{error}</div>
  }

  return <div className="mermaid-chart flex justify-center py-4" dangerouslySetInnerHTML={{ __html: svg }} />
}
