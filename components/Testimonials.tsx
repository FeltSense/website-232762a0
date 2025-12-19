'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'

interface Testimonial {
  quote: string
  author: string
  role: string
  company: string
  image: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    quote: "TaskFlow transformed how our team operates. The AI-powered scheduling eliminated bottlenecks and our project delivery time decreased by 40%. It's like having an expert project manager built into our workflow.",
    author: "Sarah Chen",
    role: "VP of Engineering",
    company: "Apex Technologies",
    image: "/images/testimonial-testimonials-social-proof-0-1766168974959.jpg",
    rating: 5
  },
  {
    quote: "We've tried countless project management tools, but TaskFlow is the first that actually adapts to how we work. The intelligent automation saves us hours every week, and the real-time collaboration features keep everyone aligned.",
    author: "Michael Rodriguez",
    role: "Product Director",
    company: "InnovateLabs",
    image: "/images/testimonial-testimonials-social-proof-1-1766168975412.jpg",
    rating: 5
  },
  {
    quote: "The ROI was immediate. TaskFlow's automation freed our team to focus on strategic work instead of administrative tasks. Our efficiency improved by 35% in the first quarter, and team satisfaction is at an all-time high.",
    author: "Emily Watson",
    role: "Head of Operations",
    company: "Catalyst Solutions",
    image: "/images/testimonial-testimonials-social-proof-2-1766168975968.jpg",
    rating: 5
  }
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-semibold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-secondary-500">
            Join thousands of teams delivering projects faster with TaskFlow
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-primary-500 text-primary-500"
                  />
                ))}
              </div>

              <blockquote className="text-gray-700 leading-relaxed mb-8">
                "{testimonial.quote}"
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.author}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-secondary-500">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}