'use client'

import { useEffect, useState } from 'react'
import { clearStoredAuth, getStoredAuth, setStoredAuth } from '@/lib/authStorage'
import {
  getDefaultSettings,
  getSettings,
  setSettings,
  type AppSettings,
} from '@/lib/settingsStorage'

export default function SettingsPage() {
  const [settings, setLocalSettings] = useState<AppSettings>(getDefaultSettings())
  const [tokenInput, setTokenInput] = useState('')

  useEffect(() => {
    setLocalSettings(getSettings())
    const auth = getStoredAuth()
    setTokenInput(auth?.token ?? '')
  }, [])

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <h1 className="text-xl font-semibold">设置</h1>
        <p className="mt-1 text-sm text-zinc-600">
          配置主服务与 CV 微服务地址（存储在浏览器本地）。
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="font-medium">服务地址</h2>
          <div className="mt-4 space-y-4">
            <div>
              <label className="text-sm font-medium">主服务（Main API）</label>
              <input
                className="mt-1 w-full rounded-md border border-zinc-200 px-3 py-2 text-sm"
                value={settings.mainApiBaseUrl}
                onChange={(e) =>
                  setLocalSettings((s) => ({ ...s, mainApiBaseUrl: e.target.value }))
                }
                placeholder="http://127.0.0.1:3000"
              />
            </div>
            <div>
              <label className="text-sm font-medium">CV 服务（CV API）</label>
              <input
                className="mt-1 w-full rounded-md border border-zinc-200 px-3 py-2 text-sm"
                value={settings.cvApiBaseUrl}
                onChange={(e) =>
                  setLocalSettings((s) => ({ ...s, cvApiBaseUrl: e.target.value }))
                }
                placeholder="http://127.0.0.1:8002"
              />
            </div>

            <div className="flex gap-2">
              <button
                className="rounded-md bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800"
                onClick={() => {
                  setSettings(settings)
                  alert('已保存')
                }}
              >
                保存
              </button>
              <button
                className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm hover:bg-zinc-50"
                onClick={() => {
                  const d = getDefaultSettings()
                  setLocalSettings(d)
                  setSettings(d)
                }}
              >
                恢复默认
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="font-medium">Token（可选手动覆盖）</h2>
          <p className="mt-1 text-sm text-zinc-600">
            一般不需要手动粘贴；登录/注册后会自动写入。
          </p>
          <div className="mt-4 space-y-3">
            <textarea
              className="h-28 w-full rounded-md border border-zinc-200 px-3 py-2 font-mono text-xs"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder="Bearer token（仅 token 字符串，不要包含 Bearer）"
            />
            <div className="flex gap-2">
              <button
                className="rounded-md bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800"
                onClick={() => {
                  const current = getStoredAuth()
                  if (!tokenInput.trim()) {
                    alert('token 不能为空')
                    return
                  }
                  setStoredAuth({
                    token: tokenInput.trim(),
                    refreshToken: current?.refreshToken,
                    user: current?.user,
                  })
                  alert('已写入 token')
                }}
              >
                写入 token
              </button>
              <button
                className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm hover:bg-zinc-50"
                onClick={() => {
                  clearStoredAuth()
                  setTokenInput('')
                }}
              >
                清空 token
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

