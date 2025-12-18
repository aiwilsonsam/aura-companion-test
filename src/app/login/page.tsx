'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { mainApiLogin } from '@/lib/mainApi'
import { setStoredAuth } from '@/lib/authStorage'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="mx-auto max-w-lg">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6">
        <h1 className="text-xl font-semibold">登录</h1>
        <p className="mt-1 text-sm text-zinc-600">
          使用邮箱或手机号登录，成功后会自动保存 token。
        </p>

        <div className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-medium">邮箱（可选）</label>
            <input
              className="mt-1 w-full rounded-md border border-zinc-200 px-3 py-2 text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="test@example.com"
            />
          </div>
          <div>
            <label className="text-sm font-medium">手机号（可选）</label>
            <input
              className="mt-1 w-full rounded-md border border-zinc-200 px-3 py-2 text-sm"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="13800000000"
            />
          </div>
          <div>
            <label className="text-sm font-medium">密码</label>
            <input
              className="mt-1 w-full rounded-md border border-zinc-200 px-3 py-2 text-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="******"
              type="password"
            />
          </div>

          {error ? (
            <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          ) : null}

          <button
            className="w-full rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
            disabled={loading}
            onClick={async () => {
              setError(null)
              setLoading(true)
              try {
                const res = await mainApiLogin({
                  email: email || undefined,
                  phone: phone || undefined,
                  password,
                })
                if (!res.success) throw new Error(res.error.message)
                setStoredAuth({
                  token: res.data.token,
                  refreshToken: res.data.refreshToken,
                  user: res.data.user,
                })
                router.push('/upload')
              } catch (e) {
                setError(e instanceof Error ? e.message : '登录失败')
              } finally {
                setLoading(false)
              }
            }}
          >
            {loading ? '登录中…' : '登录'}
          </button>

          <div className="text-sm text-zinc-600">
            没有账号？{' '}
            <Link href="/register" className="font-medium text-zinc-900 underline">
              去注册
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

