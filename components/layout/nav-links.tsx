"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const navLinks = [
  { href: "/", label: "홈" },
  { href: "/about", label: "소개" },
  { href: "/docs", label: "문서" },
]

interface NavLinksProps {
  onClick?: () => void
}

export function NavLinks({ onClick }: NavLinksProps) {
  const pathname = usePathname()

  return (
    <>
      {navLinks.map(({ href, label }) => {
        const isActive = pathname === href
        return (
          <Link
            key={href}
            href={href}
            onClick={onClick}
            aria-current={isActive ? "page" : undefined}
            className={`transition-colors hover:text-foreground/80 ${
              isActive ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            {label}
          </Link>
        )
      })}
    </>
  )
}
