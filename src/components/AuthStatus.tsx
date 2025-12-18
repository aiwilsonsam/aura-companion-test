'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { getStoredAuth, clearStoredAuth } from '@/lib/authStorage'

export function AuthStatus() {
  const [token, setToken] = useState<string | null>(null)
  const [userLabel, setUserLabel] = useState<string | null>(null)

  useEffect(() => {
    const auth = getStoredAuth()
    setToken(auth?.token ?? null)
    setUserLabel(auth?.user?.email ?? auth?.user?.phone ?? auth?.user?.name ?? null)

    const onStorage = () => {
      const nextAuth = getStoredAuth()
      setToken(nextAuth?.token ?? null)
      setUserLabel(
        nextAuth?.user?.email ??
          nextAuth?.user?.phone ??
          nextAuth?.user?.name ??
          null
      )
    }

    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const short = useMemo(() => {
    if (!token) return null
    return `${token.slice(0, 10)}…${token.slice(-6)}`
  }, [token])

  if (!token) {
    return (
      <div className="flex items-center gap-2 text-sm">
        <span className="text-zinc-500">未登录</span>
        <Link
          href="/login"
          className="rounded-md bg-zinc-900 px-3 py-2 text-white hover:bg-zinc-800"
        >
          登录
        </Link>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <div className="hidden text-zinc-600 md:block">
        <span className="font-medium text-zinc-900">{userLabel ?? '已登录'}</span>
        <span className="mx-2 text-zinc-300">·</span>
        <span className="font-mono">{short}</span>
      </div>
      <button
        className="rounded-md border border-zinc-200 bg-white px-3 py-2 hover:bg-zinc-50"
        onClick={() => {
          clearStoredAuth()
          setToken(null)
          setUserLabel(null)
        }}
      >
        退出
      </button>
    </div>
  )
}

