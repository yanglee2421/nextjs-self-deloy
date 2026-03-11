'use client'

import { ModeToggle } from '@/components/theme'
import { Button } from '@/components/ui/button'
import { Home } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '500 - 紫云充电',
  description: '服务器遇到错误',
}

export default function RootErrorBoundary() {
  return (
    <div className="flex h-dvh flex-col">
      <header className="sticky inset-x-0 top-0 flex h-16 items-center border-b px-4">
        <div className="mx-auto"></div>
        <ModeToggle />
      </header>
      <section className="mx-auto flex w-full max-w-2xl grow flex-col">
        <main className="my-auto p-6 text-center">
          <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance">
            500 - 服务器错误
          </h1>
          <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
            服务器遇到错误
          </h2>
          <div className="p-2">
            <Button size={'lg'} asChild>
              <Link href="/">
                <Home />
                回到首页
              </Link>
            </Button>
          </div>
        </main>
      </section>
      <section className="mx-auto max-w-2xl">
        <footer className="flex h-16 items-center px-4">
          <span>&copy;2026</span>
        </footer>
      </section>
    </div>
  )
}
