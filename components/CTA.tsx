'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section id="cta" className="relative bg-primary-500 py-32">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl">
            Ready to transform how your team works?
          </h2>
          <p className="mb-12 text-lg text-primary-50 sm:text-xl">
            Join thousands of teams delivering projects faster with AI-powered automation. 
            Start your free trial today—no credit card required.
          </p>
          <Link
            href="#pricing"
            className="group inline-flex items-center gap-3 rounded-lg bg-white px-8 py-4 text-base font-semibold text-primary-600 shadow-sm transition-all hover:scale-105 hover:shadow-md sm:text-lg"
          >
            Start Free Trial
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}