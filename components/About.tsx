'use client'

import Image from 'next/image'
import { Zap, Users, Target, TrendingUp } from 'lucide-react'

export default function About() {
  const stats = [
    { number: '50K+', label: 'Active Teams', icon: Users },
    { number: '2M+', label: 'Projects Delivered', icon: Target },
    { number: '40%', label: 'Faster Delivery', icon: TrendingUp },
    { number: '99.9%', label: 'Uptime', icon: Zap },
  ]

  const values = [
    {
      title: 'Built for Modern Teams',
      description: 'We understand that every team works differently. TaskFlow adapts to your workflow, not the other way around. Our AI learns from your patterns to suggest optimizations that actually work.',
    },
    {
      title: 'Obsessed with Speed',
      description: 'Time is your most valuable resource. Every feature we build is designed to help your team ship faster—from intelligent scheduling that prevents bottlenecks to real-time collaboration that eliminates endless meetings.',
    },
    {
      title: 'Intelligence That Scales',
      description: 'As your team grows, TaskFlow grows with you. Our AI-powered automation handles the complexity, so you can focus on what matters: delivering exceptional results for your customers.',
    },
  ]

  return (
    <section id="about" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="text-4xl lg:text-5xl font-semibold text-gray-900 mb-6">
            We're building the future of project management
          </h2>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            TaskFlow was born from a simple observation: teams waste countless hours on coordination, scheduling, and manual task management. We knew there was a better way.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-32">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 hover:bg-gray-100 transition-colors duration-300"
              >
                <Icon className="w-8 h-8 text-primary-500 mb-4" strokeWidth={1.5} />
                <div className="text-4xl lg:text-5xl font-semibold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 font-light">{stat.label}</div>
              </div>
            )
          })}
        </div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center mb-32">
          <div className="space-y-8">
            <h3 className="text-3xl font-semibold text-gray-900">
              From frustration to innovation
            </h3>
            <p className="text-lg text-gray-600 font-light leading-relaxed">
              After years of leading engineering teams at fast-growing startups, our founders experienced the same pain points repeatedly: project delays, miscommunication, and the constant struggle to keep everyone aligned.
            </p>
            <p className="text-lg text-gray-600 font-light leading-relaxed">
              Traditional project management tools were either too simple to handle complexity or too complex to actually use. We envisioned a platform that could intelligently automate the busywork while empowering teams to focus on creative problem-solving and execution.
            </p>
            <p className="text-lg text-gray-600 font-light leading-relaxed">
              Today, TaskFlow powers over 50,000 teams worldwide, from nimble startups to enterprise organizations. Our AI-powered platform has helped teams deliver projects 40% faster while reducing coordination overhead by more than half.
            </p>
          </div>

          <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-primary-500 to-accent-500 shadow-md">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white px-8">
                <Zap className="w-20 h-20 mx-auto mb-6 opacity-90" strokeWidth={1.5} />
                <p className="text-2xl font-light opacity-90">
                  Empowering teams to deliver their best work
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div>
          <h3 className="text-3xl font-semibold text-gray-900 mb-16 max-w-2xl">
            What drives us
          </h3>
          <div className="grid lg:grid-cols-3 gap-12">
            {values.map((value, index) => (
              <div key={index} className="space-y-4">
                <h4 className="text-xl font-semibold text-gray-900">
                  {value.title}
                </h4>
                <p className="text-gray-600 font-light leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}