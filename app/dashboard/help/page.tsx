"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  MessageSquare,
  CreditCard,
  Users,
  RefreshCw,
  HelpCircle,
  AlertTriangle,
  BookOpen,
  Headphones,
} from "lucide-react"
import Image from "next/image"

export default function HelpPage() {
  return (
    <div className="space-y-6">
      {/* Header with banner */}
      <div className="relative rounded-xl overflow-hidden h-32 md:h-40">
        <Image
          src="/images/f9ea5ecc988bbce42d7facf9c1068d3e.jpeg"
          alt="Every Nobody is Somebody"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/50 flex items-center">
          <div className="px-6">
            <h1 className="text-2xl md:text-3xl font-bold text-primary">帮助中心</h1>
            <p className="text-muted-foreground">使用指南与常见问题</p>
          </div>
        </div>
      </div>

      {/* Usage Guide */}
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            使用指南
          </CardTitle>
          <CardDescription>如何正确使用短信验证码服务</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
            <h4 className="font-medium text-primary mb-2">如何确定项目名称？</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              项目名称需与短信签名一致。例如收到短信：
              <span className="text-foreground">【闲鱼】967347（验证码仅用于您本人短信登录）</span>， 那么项目名称就是「
              <span className="text-primary font-medium">闲鱼</span>」，即短信中【】内的内容。
            </p>
            <p className="text-sm text-muted-foreground mt-2">提供给客服项目名称，即可获取对应的项目ID来使用。</p>
          </div>

          <div className="grid gap-3">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
              <AlertTriangle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="font-medium">超时处理</p>
                <p className="text-sm text-muted-foreground">如果超过3分钟未收到验证码，建议拉黑该号码重新取号</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
              <RefreshCw className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="font-medium">释放与拉黑的区别</p>
                <p className="text-sm text-muted-foreground">
                  释放号码后下次还可能分配到该号码，拉黑则该号码不会再分配给你
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pricing */}
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            价格说明
          </CardTitle>
          <CardDescription>短信验证码收费标准</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-4 rounded-lg border border-border bg-muted/20">
              <div className="text-sm text-muted-foreground mb-1">普通号码</div>
              <div className="text-2xl font-bold text-primary">
                ¥0.36<span className="text-sm font-normal text-muted-foreground">/条</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">适用于大部分项目</p>
            </div>
            <div className="p-4 rounded-lg border border-primary/30 bg-primary/5">
              <div className="text-sm text-muted-foreground mb-1">专属对接</div>
              <div className="text-2xl font-bold text-primary">联系客服</div>
              <p className="text-xs text-muted-foreground mt-2">普通号码不可用时，可联系客服进行专属对接，价格略高</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recharge */}
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-primary" />
            充值说明
          </CardTitle>
          <CardDescription>如何为账户充值</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground font-medium">
                1
              </span>
              <div>
                <p className="font-medium">最低充值金额</p>
                <p className="text-sm text-muted-foreground">
                  最低充值 <span className="text-primary font-medium">3元</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground font-medium">
                2
              </span>
              <div>
                <p className="font-medium">充值规则</p>
                <p className="text-sm text-muted-foreground">
                  充值金额仅支持 <span className="text-primary font-medium">3的倍数</span>（3元、6元、9元...），望谅解
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground font-medium">
                3
              </span>
              <div>
                <p className="font-medium">充值方式</p>
                <p className="text-sm text-muted-foreground">请联系客服进行充值</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Referral Program */}
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            邀请返利
          </CardTitle>
          <CardDescription>推荐好友赚取佣金</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
            <p className="text-sm text-muted-foreground leading-relaxed">
              邀请好友使用我们的服务，下属账号消费的 <span className="text-primary font-bold text-lg">5%</span>{" "}
              将自动返还到您的账户余额。
            </p>
            <p className="text-sm text-muted-foreground mt-3">如需开通邀请功能，请联系客服发放针对您账号的下属账号。</p>
          </div>
        </CardContent>
      </Card>

      {/* Refund */}
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5 text-primary" />
            提现/退款
          </CardTitle>
          <CardDescription>余额提现与退款说明</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
              <HelpCircle className="h-5 w-5 text-destructive mt-0.5 shrink-0" />
              <div>
                <p className="font-medium text-destructive">重要提示</p>
                <p className="text-sm text-muted-foreground">建议充值多少用多少，避免余额闲置</p>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-muted/30">
              <p className="text-sm text-muted-foreground">
                提现/退款处理周期约 <span className="text-primary font-medium">7个工作日</span>，请耐心等待。
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact */}
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Headphones className="h-5 w-5 text-primary" />
            联系客服
          </CardTitle>
          <CardDescription>如有问题请随时联系我们</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/30">
            <Image
              src="/images/a5bdd57e534d8544758632e3895a98f3.jpeg"
              alt="Nobody 9527"
              width={60}
              height={60}
              className="rounded-full"
            />
            <div>
              <p className="font-medium text-primary">Nobody SMS 客服</p>
              <p className="text-sm text-muted-foreground">充值、开户、专属对接、问题咨询</p>
              <p className="text-xs text-muted-foreground mt-1">工作时间：9:00 - 22:00</p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <a
              href="https://qm.qq.com/q/MeMTalIMAk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-lg bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-colors"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                QQ
              </div>
              <div>
                <p className="font-medium">添加客服QQ</p>
                <p className="text-sm text-muted-foreground">点击直接添加好友</p>
              </div>
            </a>
            <a
              href="https://qm.qq.com/q/gniwgMEnDi"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-lg bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-colors"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                群
              </div>
              <div>
                <p className="font-medium">Nobody SMS 3群</p>
                <p className="text-sm text-muted-foreground">点击加入官方群聊</p>
              </div>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
