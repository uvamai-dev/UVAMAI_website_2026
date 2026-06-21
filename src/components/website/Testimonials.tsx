"use client";

import { useState, useEffect } from "react";
import { StarIcon } from "@heroicons/react/24/solid";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CTO",
    company: "MedTech Solutions",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    content: "UVAMAI transformed our healthcare platform with AI-driven diagnostics. Their expertise in machine learning helped us achieve 40% faster diagnosis and 60% improved patient outcomes.",
    rating: 5,
    project: "AI-Powered Healthcare Platform"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "CEO",
    company: "Global Manufacturing Corp",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    content: "The ERP implementation by UVAMAI revolutionized our operations. We achieved 50% improvement in efficiency and $3M annual savings. Their team's dedication is unmatched.",
    rating: 5,
    project: "Enterprise Resource Planning Solution"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "IT Director",
    company: "TechCorp International",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    content: "UVAMAI's cloud migration expertise saved us 70% on infrastructure costs while achieving 99.9% uptime. Their 24/7 support ensures we never face downtime.",
    rating: 5,
    project: "Cloud Migration & Digital Transformation"
  },

  {
    id: 5,
    name: "Lisa Thompson",
    role: "Product Manager",
    company: "Digital Bank Solutions",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face",
    content: "Our mobile banking app developed by UVAMAI achieved 4.9★ rating and 200% increase in digital transactions. Their attention to user experience is remarkable.",
    rating: 5,
    project: "Mobile Banking Application"
  }
];

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-24 sm:py-32 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-base font-semibold leading-7 gradient-text uppercase tracking-wide">Testimonials</h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            What Our Clients Say
          </p>
          <p className="mt-6 text-xl leading-8 text-gray-600">
            Don't just take our word for it. Here's what industry leaders say about working with UVAMAI.
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className="relative">
          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 mx-auto max-w-4xl">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <img
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-24 h-24 rounded-full object-cover shadow-lg"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/150x150/0066ff/ffffff?text=' + testimonials[currentTestimonial].name.charAt(0);
                  }}
                />
              </div>
              
              <div className="flex-1 text-center lg:text-left">
                <div className="flex justify-center lg:justify-start mb-4">
                  {Array.from({ length: testimonials[currentTestimonial].rating }, (_, i) => (
                    <StarIcon key={`star-${i}`} className="h-6 w-6 text-yellow-400" />
                  ))}
                </div>
                
                <blockquote className="text-xl lg:text-2xl text-gray-900 font-medium mb-6 leading-relaxed">
                  "{testimonials[currentTestimonial].content}"
                </blockquote>
                
                <div>
                  <div className="font-bold text-gray-900 text-lg">
                    {testimonials[currentTestimonial].name}
                  </div>
                  <div className="text-gray-600">
                    {testimonials[currentTestimonial].role}
                  </div>
                  <div className="text-blue-600 font-semibold">
                    {testimonials[currentTestimonial].company}
                  </div>
                  <div className="text-sm text-gray-500 mt-2">
                    Project: {testimonials[currentTestimonial].project}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 gap-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  index === currentTestimonial 
                    ? 'bg-blue-600 scale-125' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Client Logos */}
        <div className="mt-20">
          <div className="text-center mb-8">
            <p className="text-gray-600">Trusted by industry leaders worldwide</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-2xl font-bold text-blue-600 mb-1">50+</div>
              <div className="text-sm text-gray-600">Happy Clients</div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-2xl font-bold text-green-600 mb-1">500+</div>
              <div className="text-sm text-gray-600">Projects Delivered</div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-2xl font-bold text-purple-600 mb-1">15+</div>
              <div className="text-sm text-gray-600">Countries Served</div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-2xl font-bold text-orange-600 mb-1">99.9%</div>
              <div className="text-sm text-gray-600">Client Satisfaction</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Join Our Success Stories?</h3>
            <p className="text-xl mb-8 opacity-90">
              Let's discuss how we can transform your business with innovative technology solutions.
            </p>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors transform hover:scale-105 duration-300">
              Start Your Project Today
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}