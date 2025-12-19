'use client'

import { Check, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Early Access</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-semibold text-gray-900 mb-4">
            Reserve Your Spot
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join forward-thinking teams getting exclusive early access to TaskFlow. Lock in founding member pricing and shape the future of project management.
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <div className="relative bg-gradient-to-br from-primary-500 to-accent-500 p-[2px] rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-white rounded-2xl p-8 sm:p-10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-4 py-1.5 rounded-full text-sm font-medium shadow-md">
                  Limited Early Access
                </div>
              </div>

              <div className="text-center mb-8 pt-4">
                <div className="flex items-baseline justify-center gap-2 mb-2">
                  <span className="text-5xl font-semibold text-gray-900">$29</span>
                  <span className="text-lg text-gray-600">one-time</span>
                </div>
                <p className="text-sm text-gray-600">Founding member pre-order price</p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 bg-primary-100 rounded-full p-1">
                    <Check className="w-4 h-4 text-primary-600" />
                  </div>
                  <span className="text-gray-700">Full access to TaskFlow Pro when we launch</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 bg-primary-100 rounded-full p-1">
                    <Check className="w-4 h-4 text-primary-600" />
                  </div>
                  <span className="text-gray-700">Lifetime 50% discount on all future plans</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 bg-primary-100 rounded-full p-1">
                    <Check className="w-4 h-4 text-primary-600" />
                  </div>
                  <span className="text-gray-700">Priority support and feature requests</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 bg-primary-100 rounded-full p-1">
                    <Check className="w-4 h-4 text-primary-600" />
                  </div>
                  <span className="text-gray-700">Exclusive access to beta features and updates</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 bg-primary-100 rounded-full p-1">
                    <Check className="w-4 h-4 text-primary-600" />
                  </div>
                  <span className="text-gray-700">Direct line to our founding team</span>
                </div>
              </div>

              <Link 
                href="#contact"
                className="block w-full bg-gradient-to-r from-primary-500 to-accent-500 text-white text-center py-4 px-6 rounded-xl font-medium text-lg hover:opacity-90 transition-opacity mb-4"
              >
                Pre-Order for $29
              </Link>

              <p className="text-center text-sm text-gray-500 mb-6">
                Secure payment powered by Stripe
              </p>

              <div className="border-t border-gray-100 pt-6">
                <p className="text-center text-sm text-gray-600">
                  <span className="font-medium text-gray-900">847 teams</span> have already reserved their spot
                </p>
              </div>
            </div>
          </div>

          <p className="text-center text-sm text-gray-500 mt-8 max-w-sm mx-auto">
            Limited to first 1,000 members. Price increases to $49 after early access period.
          </p>
        </div>
      </div>
    </section>
  )
}