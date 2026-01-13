"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wallet, Phone, Zap, Activity, ArrowRight, Sparkles } from "lucide-react"
import { getAccountInfo } from "@/lib/api"
import { toast } from "sonner"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const PRICE_MULTIPLIER = 3

interface AccountData {
  money: string
  num: number
}

export default function DashboardPage() {
  const [account, setAccount] = useState<AccountData | null>(null)
  const [loading, setLoading] = useState(true)
  const [username, setUsername] = useState("")

  useEffect(() => {
    const user = sessionStorage.getItem("sms_user")
    if (user) setUsername(user)

    const fetchAccount = async () => {
      const token = sessionStorage.getItem("sms_token")
      if (!token) return

      try {
        const res = await getAccountInfo(token)
        if (res.code === 0) {
          setAccount({ money: res.money, num: res.num })
        } else {
          toast.error("获取账户信息失败")
        }
      } catch {
        toast.error("网络错误")
      } finally {
        setLoading(false)
      }
    }

    fetchAccount()
  }, [])

  const displayMoney = account?.money ? (Number.parseFloat(account.money) * PRICE_MULTIPLIER).toFixed(2) : "0.00"

  const stats = [
    {
      title: "账户余额",
      value: loading ? "..." : `¥${displayMoney}`,
      icon: Wallet,
      description: "当前可用余额",
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      title: "最大区号数",
      value: loading ? "..." : account?.num?.toString() || "0",
      icon: Phone,
      description: "同时可占用号码数",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "单价",
      value: "¥0.36",
      icon: Zap,
      description: "每条短信价格",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "系统状态",
      value: "正常",
      icon: Activity,
      description: "API 服务正常运行",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
  ]

  return (
    <div className="space-y-8">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/20 via-primary/10 to-transparent p-6 md:p-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-sm text-primary font-medium">欢迎回来</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            {username ? `你好，${username}` : "仪表盘"}
          </h1>
          <p className="text-muted-foreground">查看您的账户概览与使用统计</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="bg-card/50 border-border/50 hover:border-primary/30 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              快速开始
            </CardTitle>
            <CardDescription>三步完成接码操作</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground font-bold">
                1
              </span>
              <div className="pt-1">
                <p className="font-medium">获取号码</p>
                <p className="text-sm text-muted-foreground">输入项目ID并选择筛选条件</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground font-bold">
                2
              </span>
              <div className="pt-1">
                <p className="font-medium">发送验证码</p>
                <p className="text-sm text-muted-foreground">在目标网站/APP使用该号码</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground font-bold">
                3
              </span>
              <div className="pt-1">
                <p className="font-medium">获取验证码</p>
                <p className="text-sm text-muted-foreground">系统自动轮询获取短信内容</p>
              </div>
            </div>
            <Link href="/dashboard/get-phone" className="block mt-4">
              <Button className="w-full group">
                立即开始
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              使用须知
            </CardTitle>
            <CardDescription>重要提示与注意事项</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
              <p className="text-sm">
                <span className="font-medium text-primary">普通号码价格：</span>
                <span className="text-foreground font-bold ml-1">¥0.36/条</span>
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                超过3分钟未收到验证码，建议拉黑该号码
              </p>
              <p className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                释放号码后还可能分配到，拉黑则不会再分配
              </p>
              <p className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                项目名称为短信中【】内的内容
              </p>
            </div>
            <Link
              href="/dashboard/help"
              className="inline-flex items-center text-sm text-primary hover:underline mt-2 group"
            >
              查看完整帮助文档
              <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
