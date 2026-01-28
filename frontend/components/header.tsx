"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, ChevronDown, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // 🔑 AUTH CONTEXT (this is the key fix)
  const { isAuthenticated, logout } = useAuth()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-serif text-2xl font-bold text-primary">
              Rivaah
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <div className="relative group">
              <button className="flex items-center gap-1 text-foreground/80 hover:text-foreground font-medium">
                Tools
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>

              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <div className="bg-card border border-border rounded-lg shadow-lg py-2 min-w-[180px]">
                  <Link href="/tools/budget-tracker" className="block px-4 py-2 hover:bg-muted">
                    Budget Tracker
                  </Link>
                  <Link href="/tools/to-do-list" className="block px-4 py-2 hover:bg-muted">
                    To-Do List
                  </Link>
                </div>
              </div>
            </div>

            <Link href="/vendors">Vendors</Link>
            <Link href="/patrika">Patrika & Invites</Link>
            <Link href="/events">Events</Link>
          </nav>

          {/* AUTH AREA */}
          <div className="hidden md:flex items-center gap-4">
            {!isAuthenticated ? (
              <Link href="/login">
                <Button variant="ghost">Sign in</Button>
              </Link>
            ) : (
              <div className="relative group">
                <button className="p-2 rounded-full hover:bg-muted">
                  <User className="w-5 h-5" />
                </button>

                <div className="absolute right-0 mt-2 w-40 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link href="/profile" className="block px-4 py-2 hover:bg-muted">
                    Profile
                  </Link>

                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 hover:bg-muted text-red-500"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>

        </div>
      </div>
    </header>
  )
}
