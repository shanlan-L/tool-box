"use client"

import { useState } from "react"
import { MarkdownEditor } from "@/components/notes/markdown-editor"
import { MarkdownPreview } from "@/components/notes/markdown-preview"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

const initialNote = `# 欢迎使用万能工具箱笔记！

这是一个支持实时预览的 **Markdown** 编辑器。

## 功能特性
- 实时渲染
- 代码高亮
- Mermaid 图表支持

### Mermaid 示例
\`\`\`mermaid
graph TD
    A[开始] --> B{一切正常?}
    B -- 是 --> C[太棒了]
    B -- 否 --> D[检查控制台]
    D --> B
\`\`\`

### 代码示例
\`\`\`typescript
const hello = "你好，世界";
console.log(hello);
\`\`\`
`

export default function NotesPage() {
  const [content, setContent] = useState(initialNote)

  return (
    <div className="h-full w-full rounded-lg border bg-background shadow-sm overflow-hidden">
        <ResizablePanelGroup direction="horizontal" className="h-full w-full">
            <ResizablePanel defaultSize={50} minSize={20}>
                <MarkdownEditor 
                    value={content} 
                    onChange={setContent} 
                    className="h-full bg-muted/20"
                />
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={50} minSize={20}>
                <div className="h-full overflow-auto bg-background">
                    <MarkdownPreview content={content} />
                </div>
            </ResizablePanel>
        </ResizablePanelGroup>
    </div>
  )
}
