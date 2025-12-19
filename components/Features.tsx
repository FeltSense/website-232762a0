'use client'

import { Brain, Users, BarChart3, Zap, Shield, Puzzle } from 'lucide-react'
import Image from 'next/image'

export default function Features() {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Scheduling',
      description: 'Save 10+ hours per week with AI-powered task prioritization and scheduling',
      image: '/images/features-grid-feature-1766168982446.png'
    },
    {
      icon: Users,
      title: 'Real-Time Collaboration',
      description: 'Real-time collaboration keeps everyone aligned and productive',
      image: null
    },
    {
      icon: BarChart3,
      title: 'Visual Project Clarity',
      description: 'Visual Gantt charts and timelines provide instant project clarity',
      image: '/images/features-grid-feature-1766168984628.png'
    },
    {
      icon: Zap,
      title: 'Smart Automation',
      description: 'Smart automation eliminates repetitive tasks and manual updates',
      image: null
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Enterprise-grade security trusted by Fortune 500 companies',
      image: null
    },
    {
      icon: Puzzle,
      title: 'Seamless Integrations',
      description: 'Seamless integrations with your existing tools and workflows',
      image: null
    }
  ]

  return (
    <section id="features" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
            Why Choose TaskFlow
          </h2>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-lg border border-gray-200 p-8 transition-all duration-300 hover:shadow-md hover:border-primary-500"
            >
              {feature.image && (
                <div className="relative h-48 mb-6 -mt-8 -mx-8 overflow-hidden rounded-t-lg">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary-50 text-primary-500 mb-6 transition-colors duration-300 group-hover:bg-primary-500 group-hover:text-white ${feature.image ? '' : ''}`}>
                <feature.icon className="w-6 h-6" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              
              <p className="text-secondary-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}