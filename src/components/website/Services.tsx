"use client";

import { useState } from "react";
import { 
  CpuChipIcon, 
  CloudIcon,
  DevicePhoneMobileIcon,
  BuildingOfficeIcon,
  WrenchScrewdriverIcon,
  RocketLaunchIcon
} from "@heroicons/react/24/outline";
import { serviceImages, comprehensiveServices } from "@/data/content";

const services = [
  {
    id: 1,
    name: "AI & Machine Learning",
    description: "Harness the power of artificial intelligence to create intelligent, adaptive solutions that learn and evolve with your business needs.",
    icon: CpuChipIcon,
    image: serviceImages.aiDevelopment,
    features: ["AI-Powered Applications", "Machine Learning Models", "Natural Language Processing", "Computer Vision"],
    color: "from-blue-500 to-cyan-500",
    services: comprehensiveServices[0].services
  },
  {
    id: 2,
    name: "Cloud & Infrastructure",
    description: "Seamlessly transition to the cloud with our comprehensive migration services and cloud-native application development.",
    icon: CloudIcon,
    image: serviceImages.cloudSolutions,
    features: ["Cloud Migration", "Multi-Cloud Architecture", "DevOps & CI/CD", "Infrastructure as Code"],
    color: "from-purple-500 to-pink-500",
    services: comprehensiveServices[1].services
  },
  {
    id: 3,
    name: "Web & Mobile Development",
    description: "Create stunning, responsive websites and mobile applications that deliver exceptional user experiences across all devices.",
    icon: DevicePhoneMobileIcon,
    image: serviceImages.webMobile,
    features: ["Progressive Web Apps", "Native Mobile Apps", "Cross-Platform Development", "E-commerce Solutions"],
    color: "from-green-500 to-teal-500",
    services: comprehensiveServices[2].services
  },
  {
    id: 4,
    name: "Enterprise Solutions",
    description: "Comprehensive enterprise software solutions including ERP, CRM, and custom business applications tailored to your needs.",
    icon: BuildingOfficeIcon,
    image: serviceImages.enterpriseSolutions,
    features: ["ERP Implementation", "CRM Solutions", "Supply Chain Management", "HR Management"],
    color: "from-orange-500 to-red-500",
    services: comprehensiveServices[3].services
  },
  {
    id: 5,
    name: "Digital Transformation",
    description: "Drive innovation and efficiency through comprehensive digital transformation strategies and implementation.",
    icon: RocketLaunchIcon,
    image: serviceImages.digitalTransformation,
    features: ["Process Automation", "Digital Strategy", "Legacy Modernization", "IoT Implementation"],
    color: "from-pink-500 to-rose-500",
    services: comprehensiveServices[4].services
  },
  {
    id: 6,
    name: "Managed Services",
    description: "Comprehensive IT infrastructure management that ensures optimal performance, security, and reliability for your business operations.",
    icon: WrenchScrewdriverIcon,
    image: serviceImages.managedIT,
    features: ["24/7 IT Support", "System Monitoring", "Backup & Recovery", "Performance Optimization"],
    color: "from-teal-500 to-cyan-500",
    services: comprehensiveServices[5].services
  }
];

export default function Services() {
  const [activeService, setActiveService] = useState(1);

  return (
    <div id="services" className="py-24 sm:py-32 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-base font-semibold leading-7 gradient-text uppercase tracking-wide">Our Services</h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Comprehensive IT Solutions
          </p>
          <p className="mt-6 text-xl leading-8 text-gray-600">
From AI and machine learning to cloud infrastructure and enterprise solutions, we deliver comprehensive technology solutions that drive business transformation and growth.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer overflow-hidden ${
                activeService === service.id ? 'ring-2 ring-blue-500 scale-105' : ''
              }`}
              onClick={() => setActiveService(service.id)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <div className="relative overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.name}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/400x200/0066ff/ffffff?text=' + service.name.split(' ')[0];
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              <div className="relative p-6">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="h-7 w-7 text-white" />
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {service.name}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                  {service.description}
                </p>
                
                <div className="space-y-1 mb-4">
                  {service.features.slice(0, 3).map((feature, idx) => (
                    <div key={`${service.id}-feature-${idx}`} className="flex items-center text-xs text-gray-500">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color} mr-2`}></div>
                      {feature}
                    </div>
                  ))}
                  {service.features.length > 3 && (
                    <div className="text-xs text-gray-400 ml-4">+{service.features.length - 3} more services</div>
                  )}
                </div>
                
                <div className="pt-4 border-t border-gray-100">
                  <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors group-hover:translate-x-1 transform duration-300 inline-flex items-center text-sm">
                    View All Services
                    <svg className="ml-1 h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Detailed Services Modal/Expandable Section */}
        {activeService && (
          <div className="mt-16 bg-white rounded-3xl shadow-xl p-8 lg:p-12">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {services.find(s => s.id === activeService)?.name} - Complete Services
              </h3>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Comprehensive solutions tailored to your business needs
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.find(s => s.id === activeService)?.services?.map((service, idx) => (
                <div key={`${activeService}-service-${idx}`} className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
                  <div className="flex items-start space-x-3">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${services.find(s => s.id === activeService)?.color} mt-2 flex-shrink-0`}></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{service}</h4>
                      <p className="text-sm text-gray-600">Professional implementation and support for {service.toLowerCase()}</p>
                    </div>
                  </div>
                </div>
              )) || []}
            </div>
            
            <div className="mt-8 text-center">
              <button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                Get Started with {services.find(s => s.id === activeService)?.name}
              </button>
            </div>
          </div>
        )}
        
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-3xl p-8 lg:p-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose UVAMAI?</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">500+</div>
                <div className="text-gray-600">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">50+</div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">15+</div>
                <div className="text-gray-600">Countries Served</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text mb-2">24/7</div>
                <div className="text-gray-600">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}