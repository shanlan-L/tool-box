"use client"

import CodeMirror from "@uiw/react-codemirror"
import { markdown, markdownLanguage } from "@codemirror/lang-markdown"
import { languages } from "@codemirror/language-data"
import { useTheme } from "next-themes" // If we have theme provider, otherwise default
import { EditorView } from "@codemirror/view"

interface MarkdownEditorProps {
  value: string
  onChange: (value: string) => void
  className?: string
}

export function MarkdownEditor({ value, onChange, className }: MarkdownEditorProps) {
  // Simple theme handling - could be improved
  const theme = EditorView.theme({
    "&": { height: "100%", fontSize: "14px" },
    ".cm-scroller": { overflow: "auto" },
  })

  return (
    <div className={className}>
      <CodeMirror
        value={value}
        height="100%"
        extensions={[
          markdown({ base: markdownLanguage, codeLanguages: languages }),
          theme,
          EditorView.lineWrapping
        ]}
        onChange={onChange}
        className="h-full"
      />
    </div>
  )
}
