"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Lock, User, Loader2, Star } from "lucide-react"
import { login as apiLogin } from "@/lib/api"
import { toast } from "sonner"
import Image from "next/image"

export default function LoginPage() {
  const [user, setUser] = useState("")
  const [pass, setPass] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !pass) {
      toast.error("请输入账号和密码")
      return
    }

    setLoading(true)
    try {
      const res = await apiLogin(user, pass)
      if (res.code === 0) {
        sessionStorage.setItem("sms_token", res.token)
        sessionStorage.setItem("sms_user", user)
        toast.success("登录成功，欢迎回来！")
        router.push("/dashboard")
      } else {
        toast.error(res.msg || "登录失败")
      }
    } catch {
      toast.error("网络错误，请稍后重试")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background via-background to-primary/5">
      <div className="w-full h-36 md:h-52 relative overflow-hidden">
        <Image
          src="/images/f9ea5ecc988bbce42d7facf9c1068d3e.jpeg"
          alt="Every Nobody is Somebody"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>

      <div className="flex-1 flex items-center justify-center p-4 -mt-20 md:-mt-24">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center mb-6">
              <div className="relative">
                <div className="absolute -inset-2 bg-primary/20 rounded-full blur-xl animate-pulse" />
                <Image
                  src="/images/a5bdd57e534d8544758632e3895a98f3.jpeg"
                  alt="Nobody 9527"
                  width={100}
                  height={100}
                  className="relative rounded-full border-4 border-primary shadow-2xl shadow-primary/30"
                />
              </div>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Star className="w-5 h-5 text-primary fill-primary" />
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-primary">Nobody SMS</h1>
              <Star className="w-5 h-5 text-primary fill-primary" />
            </div>
            <p className="text-muted-foreground text-lg">Every Nobody is Somebody</p>
          </div>

          <Card className="border-primary/20 bg-card/90 backdrop-blur-sm shadow-xl shadow-primary/10">
            <CardHeader className="space-y-1 pb-4">
              <CardTitle className="text-xl text-center">登录账号</CardTitle>
              <CardDescription className="text-center">使用您的账号和密码登录</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="user" className="text-sm font-medium">
                    账号
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="user"
                      type="text"
                      placeholder="请输入账号"
                      value={user}
                      onChange={(e) => setUser(e.target.value)}
                      className="pl-11 h-12 bg-input border-border focus:border-primary focus:ring-primary/20"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pass" className="text-sm font-medium">
                    密码
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="pass"
                      type="password"
                      placeholder="请输入密码"
                      value={pass}
                      onChange={(e) => setPass(e.target.value)}
                      className="pl-11 h-12 bg-input border-border focus:border-primary focus:ring-primary/20"
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full h-12 font-semibold text-base shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      登录中...
                    </>
                  ) : (
                    "登 录"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              如需注册账号请
              <a
                href="https://qm.qq.com/q/MeMTalIMAk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium ml-1"
              >
                联系客服
              </a>
            </p>
            <p className="text-xs text-muted-foreground/60">专业的短信验证码接收平台</p>
          </div>
        </div>
      </div>
    </div>
  )
}
