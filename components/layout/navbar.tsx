"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ThemeToggle } from "./theme-toggle"
import { NavLinks } from "./nav-links"

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 max-w-screen-2xl items-center px-4">
        {/* 데스크톱 로고 + 네비게이션 */}
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="hidden font-bold sm:inline-block">
              Next.js Starter Kit
            </span>
          </Link>
          <nav className="flex items-center gap-4 text-sm lg:gap-6">
            <NavLinks />
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          {/* 모바일 로고 */}
          <Link href="/" className="flex items-center space-x-2 md:hidden">
            <span className="font-bold">Next.js Starter Kit</span>
          </Link>

          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="hidden sm:flex">
              v1.0.0
            </Badge>
            <ThemeToggle />

            {/* 모바일 햄버거 메뉴 */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="메뉴 열기"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64">
                <div className="flex flex-col gap-6 pt-6">
                  <Link
                    href="/"
                    className="font-bold text-lg"
                    onClick={() => setOpen(false)}
                  >
                    Next.js Starter Kit
                  </Link>
                  <nav className="flex flex-col gap-4 text-sm">
                    <NavLinks onClick={() => setOpen(false)} />
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
