'use client'

import { useState } from 'react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm border-b border-revtrack-border">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Global">
        {/* Logo */}
        <div className="flex lg:flex-1">
          <a href="#" className="-m-1.5 p-1.5">
            <span className="sr-only">RevTrack</span>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-revtrack-primary rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-revtrack-text-primary text-xl font-semibold">RevTrack</span>
            </div>
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-revtrack-text-secondary"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Desktop navigation */}
        <div className="hidden lg:flex lg:gap-x-12">
          <a href="#" className="text-revtrack-text-secondary hover:text-revtrack-primary font-medium transition-colors">Home</a>
          <a href="#features" className="text-revtrack-text-secondary hover:text-revtrack-primary font-medium transition-colors">Features</a>
          <a href="#how-it-works" className="text-revtrack-text-secondary hover:text-revtrack-primary font-medium transition-colors">How It Works</a>
          <a href="#testimonials" className="text-revtrack-text-secondary hover:text-revtrack-primary font-medium transition-colors">Testimonials</a>
          <a href="#contact" className="text-revtrack-text-secondary hover:text-revtrack-primary font-medium transition-colors">Contact</a>
        </div>

        {/* User actions */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-4">
          <a
            href="/auth"
            className="text-revtrack-text-secondary hover:text-revtrack-primary font-medium transition-colors"
          >
            Login
          </a>
          <a
            href="/auth"
            className="revtrack-button-primary"
          >
            Sign Up
          </a>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden">
          <div className="fixed inset-0 z-50" />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-revtrack-border">
            <div className="flex items-center justify-between">
              <a href="#" className="-m-1.5 p-1.5">
                <span className="sr-only">RevTrack</span>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-revtrack-primary rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-revtrack-text-primary text-xl font-semibold">RevTrack</span>
                </div>
              </a>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-revtrack-text-secondary"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-revtrack-border">
                <div className="space-y-2 py-6">
                  <a href="#" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-revtrack-primary">Home</a>
                  <a href="#features" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-revtrack-text-primary hover:bg-revtrack-background">Features</a>
                  <a href="#how-it-works" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-revtrack-text-primary hover:bg-revtrack-background">How It Works</a>
                  <a href="#testimonials" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-revtrack-text-primary hover:bg-revtrack-background">Testimonials</a>
                  <a href="#contact" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-revtrack-text-primary hover:bg-revtrack-background">Contact</a>
                </div>
                <div className="py-6 space-y-2">
                  <a href="/auth" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-revtrack-text-primary hover:bg-revtrack-background">Login</a>
                  <a href="/auth" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-revtrack-primary bg-revtrack-primary/10">Sign Up</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
