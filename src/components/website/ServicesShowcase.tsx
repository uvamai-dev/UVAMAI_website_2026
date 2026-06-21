"use client";

import { useState } from "react";
import { comprehensiveServices } from "@/data/content";
import { 
  CpuChipIcon,
  CloudIcon,
  DevicePhoneMobileIcon,
  BuildingOfficeIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  RocketLaunchIcon,
  WrenchScrewdriverIcon
} from "@heroicons/react/24/outline";

const categoryIcons = {
  "AI & Machine Learning": CpuChipIcon,
  "Cloud & Infrastructure": CloudIcon,
  "Web & Mobile Development": DevicePhoneMobileIcon,
  "Enterprise Solutions": BuildingOfficeIcon,
  "Data & Analytics": ChartBarIcon,
  "Cybersecurity": ShieldCheckIcon,
  "Digital Transformation": RocketLaunchIcon,
  "Managed Services": WrenchScrewdriverIcon
};

const categoryColors = {
  "AI & Machine Learning": "from-blue-500 to-cyan-500",
  "Cloud & Infrastructure": "from-purple-500 to-pink-500",
  "Web & Mobile Development": "from-green-500 to-teal-500",
  "Enterprise Solutions": "from-orange-500 to-red-500",
  "Data & Analytics": "from-yellow-500 to-orange-500",
  "Cybersecurity": "from-indigo-500 to-purple-500",
  "Digital Transformation": "from-pink-500 to-rose-500",
  "Managed Services": "from-teal-500 to-cyan-500"
};

export default function ServicesShowcase() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <div className="py-24 sm:py-32 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-base font-semibold leading-7 gradient-text uppercase tracking-wide">
            Complete Service Portfolio
          </h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            60+ Specialized Services
          </p>
          <p className="mt-6 text-xl leading-8 text-gray-600">
            Comprehensive technology solutions across 8 core service areas, 
            designed to transform your business operations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {comprehensiveServices.map((category, index) => {
            const IconComponent = categoryIcons[category.category as keyof typeof categoryIcons];
            const colorClass = categoryColors[category.category as keyof typeof categoryColors];
            const isActive = activeCategory === category.category;

            return (
              <div
                key={category.category}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer overflow-hidden ${
                  isActive ? 'ring-2 ring-blue-500 scale-105' : ''
                }`}
                onClick={() => setActiveCategory(isActive ? null : category.category)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-6">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${colorClass} mb-4`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {category.category}
                  </h3>
                  
                  <div className="text-sm text-gray-600 mb-4">
                    {category.services.length} specialized services
                  </div>
                  
                  <div className="space-y-2">
                    {category.services.slice(0, isActive ? category.services.length : 4).map((service, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-600">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${colorClass} mr-2 flex-shrink-0`}></div>
                        <span className="truncate">{service}</span>
                      </div>
                    ))}
                    
                    {!isActive && category.services.length > 4 && (
                      <div className="text-xs text-blue-600 font-medium mt-2">
                        +{category.services.length - 4} more services
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors text-sm inline-flex items-center">
                      {isActive ? 'Show Less' : 'View All Services'}
                      <svg 
                        className={`ml-1 h-3 w-3 transition-transform ${isActive ? 'rotate-180' : ''}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-8 lg:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
              Our comprehensive service portfolio covers every aspect of your digital transformation journey. 
              Let's discuss how we can help you achieve your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
              >
                Get Free Consultation
              </a>
              <a
                href="#portfolio"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
              >
                View Our Work
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}