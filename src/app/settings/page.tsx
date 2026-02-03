"use client"

import { useTheme } from "next-themes"
import { Monitor, Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function SettingsPage() {
  const { setTheme, theme } = useTheme()

  return (
    <div className="flex flex-col gap-6 max-w-2xl mx-auto w-full pt-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">设置</h1>
        <p className="text-muted-foreground">
          管理您的万能工具箱偏好设置。
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>外观</CardTitle>
          <CardDescription>
            自定义应用程序的外观和感觉。自动切换深色和浅色模式。
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between space-x-2">
            <Label htmlFor="theme-mode" className="flex flex-col space-y-1">
              <span>深色模式</span>
              <span className="font-normal text-xs text-muted-foreground">
                开启后界面将变为深色风格
              </span>
            </Label>
            <Switch
              id="theme-mode"
              checked={theme === "dark"}
              onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
            />
          </div>
          
          <div className="grid grid-cols-3 gap-2 pt-2">
             <Button variant="outline" className="flex flex-col gap-2 h-20" onClick={() => setTheme("light")}>
                <Sun className="h-5 w-5" />
                <span>浅色</span>
             </Button>
             <Button variant="outline" className="flex flex-col gap-2 h-20" onClick={() => setTheme("dark")}>
                <Moon className="h-5 w-5" />
                <span>深色</span>
             </Button>
             <Button variant="outline" className="flex flex-col gap-2 h-20" onClick={() => setTheme("system")}>
                <Monitor className="h-5 w-5" />
                <span>跟随系统</span>
             </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>关于</CardTitle>
          <CardDescription>
            软件版本及相关信息。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between py-2 border-b">
            <span className="text-sm font-medium">版本</span>
            <span className="text-sm text-muted-foreground">v0.1.0 (Beta)</span>
          </div>
          <div className="flex justify-between py-2 pt-4">
            <span className="text-sm font-medium">开发者</span>
            <span className="text-sm text-muted-foreground">Antigravity AI</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
