'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AuthStatus } from '@/components/AuthStatus'

function NavLink({
  href,
  label,
}: {
  href: string
  label: string
}) {
  const pathname = usePathname()
  const active = pathname === href

  return (
    <Link
      href={href}
      className={[
        'rounded-md px-3 py-2 text-sm font-medium transition-colors',
        active ? 'bg-zinc-900 text-white' : 'text-zinc-700 hover:bg-zinc-100',
      ].join(' ')}
    >
      {label}
    </Link>
  )
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-semibold tracking-tight">
              Aura Companion Web
            </Link>
            <nav className="hidden items-center gap-1 md:flex">
              <NavLink href="/upload" label="上传 & 分析" />
              <NavLink href="/settings" label="设置" />
            </nav>
          </div>
          <AuthStatus />
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-6">{children}</main>
    </div>
  )
}

