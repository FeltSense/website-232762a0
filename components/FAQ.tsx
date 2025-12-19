'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: "How does AI-powered scheduling work?",
    answer: "TaskFlow's AI analyzes your team's work patterns, capacity, and project dependencies to automatically optimize schedules. It learns from your workflow over time, suggesting the most efficient task sequences and identifying potential bottlenecks before they impact delivery."
  },
  {
    question: "Can I integrate TaskFlow with existing tools?",
    answer: "Yes. TaskFlow integrates seamlessly with popular tools like Slack, GitHub, Jira, and Google Workspace. Our API and webhooks allow custom integrations, ensuring TaskFlow fits naturally into your existing workflow without disrupting your team's processes."
  },
  {
    question: "What makes TaskFlow different from other project management tools?",
    answer: "TaskFlow goes beyond basic task tracking by using intelligent automation that adapts to your specific workflow. While traditional tools require manual updates and scheduling, TaskFlow proactively suggests optimizations, automates routine decisions, and provides real-time insights that help teams deliver faster."
  },
  {
    question: "How quickly can my team get started?",
    answer: "Most teams are fully operational within 24 hours. Our onboarding process guides you through importing existing projects, inviting team members, and configuring workflows. The AI begins learning your patterns immediately, with meaningful insights typically appearing within the first week."
  },
  {
    question: "Is my data secure?",
    answer: "Absolutely. We use bank-level encryption (AES-256) for data at rest and in transit. TaskFlow is SOC 2 Type II certified and GDPR compliant. Your data is hosted in secure, redundant data centers with regular backups and 99.9% uptime SLA."
  },
  {
    question: "What happens if I need to scale my team?",
    answer: "TaskFlow scales effortlessly with your team. Our pricing is flexible and transparent—simply add users as you grow. The AI becomes more powerful with larger teams, identifying cross-functional dependencies and optimization opportunities that smaller teams might miss."
  }
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-semibold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-secondary-500 max-w-2xl mx-auto font-light">
            Everything you need to know about TaskFlow. Can't find what you're looking for? Reach out to our support team.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden transition-all duration-200 hover:border-primary-500"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left bg-white hover:bg-gray-50 transition-colors duration-200"
                aria-expanded={openIndex === index}
              >
                <span className="text-lg font-medium text-gray-900 pr-8">
                  {faq.question}
                </span>
                <span className="flex-shrink-0 text-primary-500">
                  {openIndex === index ? (
                    <Minus className="w-5 h-5" />
                  ) : (
                    <Plus className="w-5 h-5" />
                  )}
                </span>
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-8 pb-6 pt-2">
                  <p className="text-secondary-500 leading-relaxed font-light">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-secondary-500 mb-6">
            Still have questions?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-primary-500 rounded-lg hover:bg-primary-600 transition-colors duration-200"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  )
}