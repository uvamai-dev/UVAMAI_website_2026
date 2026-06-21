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
  WrenchScrewdriverIcon,
  CheckCircleIcon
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

export default function AllServices() {
  const [activeCategory, setActiveCategory] = useState<string>(comprehensiveServices[0].category);

  return (
    <div id="all-services" className="py-24 sm:py-32 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-base font-semibold leading-7 gradient-text uppercase tracking-wide">
            Complete Portfolio
          </h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            All UVAMAI Services
          </p>
          <p className="mt-6 text-xl leading-8 text-gray-600">
            Comprehensive technology solutions from UVAM.AI - your trusted partner for digital transformation
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {comprehensiveServices.map((category) => {
            const IconComponent = categoryIcons[category.category as keyof typeof categoryIcons];
            const isActive = activeCategory === category.category;
            
            return (
              <button
                key={category.category}
                onClick={() => setActiveCategory(category.category)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-all duration-300 text-sm ${
                  isActive
                    ? 'gradient-bg text-white shadow-lg transform scale-105'
                    : 'bg-white text-gray-600 hover:bg-gray-100 hover:scale-105 shadow-sm'
                }`}
              >
                <IconComponent className="h-4 w-4" />
                {category.category}
              </button>
            );
          })}
        </div>

        {/* Active Category Services */}
        {comprehensiveServices.map((category) => {
          if (category.category !== activeCategory) return null;
          
          const IconComponent = categoryIcons[category.category as keyof typeof categoryIcons];
          const colorClass = categoryColors[category.category as keyof typeof categoryColors];

          return (
            <div key={category.category} className="bg-white rounded-3xl shadow-xl p-8 lg:p-12">
              <div className="text-center mb-12">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${colorClass} mb-6`}>
                  <IconComponent className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">{category.category}</h3>
                <p className="text-gray-600 max-w-3xl mx-auto">
                  {category.category === "AI & Machine Learning" && "Harness the power of artificial intelligence to create intelligent, adaptive solutions that learn and evolve with your business needs."}
                  {category.category === "Cloud & Infrastructure" && "Seamlessly transition to the cloud with our comprehensive migration services and cloud-native application development."}
                  {category.category === "Web & Mobile Development" && "Create stunning, responsive websites and mobile applications that deliver exceptional user experiences across all devices."}
                  {category.category === "Enterprise Solutions" && "Comprehensive enterprise software solutions including ERP, CRM, and custom business applications tailored to your needs."}
                  {category.category === "Data & Analytics" && "Transform raw data into actionable insights with our advanced analytics and business intelligence solutions."}
                  {category.category === "Cybersecurity" && "Protect your digital assets with advanced security measures, threat detection, and compliance management."}
                  {category.category === "Digital Transformation" && "Drive innovation and efficiency through comprehensive digital transformation strategies and implementation."}
                  {category.category === "Managed Services" && "Comprehensive IT infrastructure management that ensures optimal performance, security, and reliability for your business operations."}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.services.map((service, idx) => (
                  <div key={idx} className="bg-gray-50 rounded-xl p-6 hover:bg-blue-50 transition-colors duration-200 group">
                    <div className="flex items-start gap-4">
                      <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${colorClass} mt-2 flex-shrink-0`}></div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                          {service}
                        </h4>
                        <div className="flex items-center text-sm text-gray-500">
                          <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                          <span>Available 24/7</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-8 lg:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Get Started with UVAM.AI?
            </h3>
            <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
              Our team of experts is ready to help you choose the right services for your business needs. 
              Contact us for a free consultation and discover how UVAMAI can transform your operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
              >
                Get Free Consultation
              </a>
              <a
                href="#demo"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
              >
                Watch Our Demos
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}