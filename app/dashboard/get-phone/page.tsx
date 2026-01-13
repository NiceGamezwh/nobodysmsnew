"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, Copy, Check, Phone, MessageSquare } from "lucide-react"
import {
  getPhone,
  specifyPhone,
  getMessage,
  releasePhone,
  addBlack,
  releaseAllPhones,
  ISP_OPTIONS,
  ASCRIPTION_OPTIONS,
  type PhoneResponse,
  type MessageResponse,
} from "@/lib/api"
import { toast } from "sonner"

export default function GetPhonePage() {
  const [sid, setSid] = useState("")
  const [isp, setIsp] = useState("")
  const [ascription, setAscription] = useState("")
  const [paragraph, setParagraph] = useState("")
  const [exclude, setExclude] = useState("")
  const [specifiedPhone, setSpecifiedPhone] = useState("")
  const [loading, setLoading] = useState(false)
  const [specifyLoading, setSpecifyLoading] = useState(false)
  const [phoneResult, setPhoneResult] = useState<PhoneResponse | null>(null)
  const [copied, setCopied] = useState(false)

  // 验证码相关状态
  const [codeResult, setCodeResult] = useState<MessageResponse | null>(null)
  const [autoRefresh, setAutoRefresh] = useState(false)
  const [pollCount, setPollCount] = useState(0)
  const maxPollCount = 100
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  // 复制号码
  const copyPhone = async () => {
    if (!phoneResult?.phone) return
    await navigator.clipboard.writeText(phoneResult.phone)
    setCopied(true)
    toast.success("号码已复制")
    setTimeout(() => setCopied(false), 2000)
  }

  // 复制验证码
  const copyCode = async () => {
    if (!codeResult?.yzm) return
    await navigator.clipboard.writeText(codeResult.yzm)
    toast.success("验证码已复制")
  }

  // 获取号码
  const handleGetPhone = async () => {
    if (!sid) {
      toast.error("请输入项目ID")
      return
    }

    const token = sessionStorage.getItem("sms_token")
    if (!token) {
      toast.error("请先登录")
      return
    }

    setLoading(true)
    setCodeResult(null)
    stopAutoRefresh()

    try {
      const res = await getPhone(token, sid, {
        isp: isp || undefined,
        ascription: ascription || undefined,
        paragraph: paragraph || undefined,
        exclude: exclude || undefined,
      })
      if (res.code === "0") {
        setPhoneResult(res)
        toast.success("获取号码成功")
        startAutoRefresh()
      } else {
        toast.error(res.msg || "获取号码失败")
      }
    } catch {
      toast.error("网络错误")
    } finally {
      setLoading(false)
    }
  }

  // 指定号码
  const handleSpecifyPhone = async () => {
    if (!sid || !specifiedPhone) {
      toast.error("请输入项目ID和号码")
      return
    }

    const token = sessionStorage.getItem("sms_token")
    if (!token) {
      toast.error("请先登录")
      return
    }

    setSpecifyLoading(true)
    setCodeResult(null)
    stopAutoRefresh()

    try {
      const res = await specifyPhone(token, sid, specifiedPhone)
      if (res.code === "0") {
        setPhoneResult(res)
        toast.success("指定号码成功")
        startAutoRefresh()
      } else {
        toast.error(res.msg || "指定号码失败")
      }
    } catch {
      toast.error("网络错误")
    } finally {
      setSpecifyLoading(false)
    }
  }

  // 获取验证码
  const fetchMessage = async () => {
    if (!sid || !phoneResult?.phone) return false

    const token = sessionStorage.getItem("sms_token")
    if (!token) return false

    try {
      const res = await getMessage(token, sid, phoneResult.phone)
      setCodeResult(res)
      if (res.code === "0" && res.yzm) {
        toast.success("获取验证码成功")
        return true
      }
      return false
    } catch {
      return false
    }
  }

  // 开始自动轮询
  const startAutoRefresh = () => {
    setAutoRefresh(true)
    setPollCount(0)
  }

  // 停止自动轮询
  const stopAutoRefresh = () => {
    setAutoRefresh(false)
    setPollCount(0)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  // 自动轮询逻辑
  useEffect(() => {
    if (autoRefresh && phoneResult?.phone && sid) {
      const doRefresh = async () => {
        const success = await fetchMessage()
        if (success) {
          stopAutoRefresh()
        } else {
          setPollCount((prev) => {
            if (prev >= maxPollCount - 1) {
              stopAutoRefresh()
              toast.error("轮询已达上限")
              return prev
            }
            return prev + 1
          })
        }
      }

      doRefresh()
      intervalRef.current = setInterval(doRefresh, 3000)
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [autoRefresh, phoneResult?.phone, sid])

  // 释放号码
  const handleReleasePhone = async () => {
    if (!sid || !phoneResult?.phone) return

    const token = sessionStorage.getItem("sms_token")
    if (!token) return

    stopAutoRefresh()

    try {
      const res = await releasePhone(token, sid, phoneResult.phone)
      if (res.code === "0") {
        toast.success("号码已释放")
        setPhoneResult(null)
        setCodeResult(null)
      } else {
        toast.error(res.msg || "释放失败")
      }
    } catch {
      toast.error("网络错误")
    }
  }

  // 拉黑号码
  const handleBlacklistPhone = async () => {
    if (!sid || !phoneResult?.phone) return

    const token = sessionStorage.getItem("sms_token")
    if (!token) return

    stopAutoRefresh()

    try {
      const res = await addBlack(token, sid, phoneResult.phone)
      if (res.code === "0") {
        toast.success("号码已拉黑")
        setPhoneResult(null)
        setCodeResult(null)
      } else {
        toast.error(res.msg || "拉黑失败")
      }
    } catch {
      toast.error("网络错误")
    }
  }

  // 释放全部
  const handleReleaseAll = async () => {
    const token = sessionStorage.getItem("sms_token")
    if (!token) return

    if (!confirm("确定要释放全部号码吗？")) return

    stopAutoRefresh()

    try {
      const res = await releaseAllPhones(token)
      if (res.code === "0") {
        toast.success("已释放全部号码")
        setPhoneResult(null)
        setCodeResult(null)
      } else {
        toast.error(res.msg || "释放失败")
      }
    } catch {
      toast.error("网络错误")
    }
  }

  return (
    <div className="max-w-xl mx-auto space-y-4 p-4">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10">
          <Phone className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold">获取号码</h1>
          <p className="text-sm text-muted-foreground">输入项目ID开始接收验证码</p>
        </div>
      </div>

      {/* 项目ID输入 */}
      <div className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
        <Input
          placeholder="请输入项目ID"
          value={sid}
          onChange={(e) => setSid(e.target.value)}
          className="border-0 bg-transparent text-primary text-lg h-14 placeholder:text-muted-foreground px-4"
        />
      </div>

      {/* 运营商和类型选择 */}
      <div className="grid grid-cols-2 gap-3">
        <Select value={isp} onValueChange={setIsp}>
          <SelectTrigger className="bg-card border-border h-12 text-primary rounded-xl">
            <SelectValue placeholder="不限运营商" />
          </SelectTrigger>
          <SelectContent>
            {ISP_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value || "all"}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={ascription} onValueChange={setAscription}>
          <SelectTrigger className="bg-card border-border h-12 text-primary rounded-xl">
            <SelectValue placeholder="不限类型" />
          </SelectTrigger>
          <SelectContent>
            {ASCRIPTION_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value || "all"}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* 指定号段 */}
      <div className="bg-card rounded-xl border border-border flex items-center overflow-hidden shadow-sm">
        <span className="px-4 py-3 text-sm text-muted-foreground bg-muted/50 border-r border-border min-w-[100px] font-medium">
          指定号段
        </span>
        <Input
          placeholder="请输入指定号段"
          value={paragraph}
          onChange={(e) => setParagraph(e.target.value)}
          className="border-0 bg-transparent h-12 flex-1"
        />
      </div>

      {/* 排除号段 */}
      <div className="bg-card rounded-xl border border-border flex items-center overflow-hidden shadow-sm">
        <span className="px-4 py-3 text-sm text-muted-foreground bg-muted/50 border-r border-border min-w-[100px] font-medium">
          排除号段
        </span>
        <Input
          placeholder="请输入排除号段"
          value={exclude}
          onChange={(e) => setExclude(e.target.value)}
          className="border-0 bg-transparent h-12 flex-1"
        />
      </div>

      {/* 指定号码 */}
      <div className="bg-card rounded-xl border border-border flex items-center overflow-hidden shadow-sm">
        <span className="px-4 py-3 text-sm text-muted-foreground bg-muted/50 border-r border-border min-w-[100px] font-medium">
          指定号码
        </span>
        <Input
          placeholder="请输入需要指定的号码"
          value={specifiedPhone}
          onChange={(e) => setSpecifiedPhone(e.target.value)}
          className="border-0 bg-transparent h-12 flex-1"
        />
        <Button
          onClick={handleSpecifyPhone}
          disabled={specifyLoading || !specifiedPhone}
          className="h-12 rounded-none bg-amber-500 hover:bg-amber-600 text-white px-6 font-medium"
        >
          {specifyLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "指定"}
        </Button>
      </div>

      {/* 号码显示 */}
      <div className="bg-card rounded-xl border border-border flex items-center overflow-hidden shadow-sm">
        <span className="px-4 py-3 text-sm text-muted-foreground bg-muted/50 border-r border-border min-w-[100px] font-medium">
          号码
        </span>
        <div className="flex-1 px-4 py-3 flex items-center gap-2">
          {phoneResult ? (
            <>
              <span className="text-primary font-mono text-xl font-bold tracking-wide">{phoneResult.phone}</span>
              <button onClick={copyPhone} className="p-1.5 hover:bg-muted rounded-lg transition-colors">
                {copied ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Copy className="h-4 w-4 text-muted-foreground" />
                )}
              </button>
            </>
          ) : (
            <span className="text-muted-foreground">等待获取...</span>
          )}
        </div>
        {phoneResult && (
          <Button
            onClick={handleReleasePhone}
            className="h-12 rounded-none bg-teal-500 hover:bg-teal-600 text-white px-6 font-medium"
          >
            释放
          </Button>
        )}
      </div>

      {/* 三个操作按钮 */}
      <div className="grid grid-cols-3 gap-3">
        <Button
          onClick={handleGetPhone}
          disabled={loading}
          className="h-12 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-xl shadow-lg shadow-blue-500/25"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "取号"}
        </Button>
        <Button
          onClick={handleBlacklistPhone}
          disabled={!phoneResult}
          className="h-12 bg-red-400 hover:bg-red-500 text-white font-medium rounded-xl shadow-lg shadow-red-400/25"
        >
          拉黑
        </Button>
        <Button
          onClick={handleReleaseAll}
          variant="secondary"
          className="h-12 bg-gray-400 hover:bg-gray-500 text-white font-medium rounded-xl"
        >
          释放全部
        </Button>
      </div>

      {/* 号码信息显示 */}
      {phoneResult && (
        <div className="bg-muted/30 rounded-xl px-4 py-3 text-sm flex items-center gap-3 flex-wrap border border-border/50">
          <span className="text-muted-foreground">最后来码时间:</span>
          <span className="font-medium">{new Date().toLocaleString("zh-CN")}</span>
          <span className="bg-card px-2.5 py-1 rounded-lg border border-border text-xs font-medium">
            {phoneResult.sp}
          </span>
          <span className="bg-card px-2.5 py-1 rounded-lg border border-border text-xs font-medium">
            {phoneResult.phone_gsd}
          </span>
        </div>
      )}

      <div className="flex items-center gap-3 pt-4">
        <div className="p-2 rounded-lg bg-primary/10">
          <MessageSquare className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-bold">验证码信息</h2>
          <p className="text-sm text-muted-foreground">
            {autoRefresh ? `自动轮询中 (${pollCount}/${maxPollCount})` : "等待获取"}
          </p>
        </div>
      </div>

      {/* 识别码 */}
      <div className="bg-card rounded-xl border border-border flex items-center overflow-hidden shadow-sm">
        <span className="px-4 py-3 text-sm text-muted-foreground bg-muted/50 border-r border-border min-w-[100px] font-medium">
          识别码
        </span>
        <div className="flex-1 px-4 py-3 flex items-center gap-2">
          {codeResult?.code === "0" && codeResult?.yzm ? (
            <>
              <span className="text-primary font-mono text-2xl font-bold tracking-widest">{codeResult.yzm}</span>
              <button onClick={copyCode} className="p-1.5 hover:bg-muted rounded-lg transition-colors">
                <Copy className="h-4 w-4 text-muted-foreground" />
              </button>
            </>
          ) : (
            <span className="text-muted-foreground">等待获取验证码...</span>
          )}
        </div>
      </div>

      {/* 短信内容 */}
      <div className="bg-card rounded-xl border border-border flex items-start overflow-hidden shadow-sm">
        <span className="px-4 py-3 text-sm text-muted-foreground bg-muted/50 border-r border-border min-w-[100px] font-medium">
          短信内容
        </span>
        <div className="flex-1 px-4 py-3 min-h-[56px]">
          {codeResult?.code === "0" && codeResult?.sms ? (
            <span className="text-foreground leading-relaxed">{codeResult.sms}</span>
          ) : (
            <span className="text-muted-foreground">
              {phoneResult && autoRefresh ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  等待获取验证码...
                </span>
              ) : (
                "等待获取验证码..."
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
