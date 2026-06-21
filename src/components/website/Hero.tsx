"use client";

import { useState, useEffect } from "react";
import { ChevronDownIcon, PlayIcon } from "@heroicons/react/24/outline";
import Logo from "./Logo";

const typingTexts = [
  "AI-Driven Solutions",
  "Digital Transformation", 
  "Cloud Innovation",
  "Enterprise Solutions",
  "Cybersecurity Excellence",
  "Data Analytics"
];

export default function Hero() {
  const [currentText, setCurrentText] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const current = typingTexts[currentText];
      
      if (!isDeleting) {
        setDisplayText(current.substring(0, displayText.length + 1));
        
        if (displayText === current) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(current.substring(0, displayText.length - 1));
        
        if (displayText === "") {
          setIsDeleting(false);
          setCurrentText((prev) => (prev + 1) % typingTexts.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentText]);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&h=1080&fit=crop&q=80" 
          alt="Technology Background" 
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/90 via-white/95 to-cyan-50/90"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%230066ff%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 floating-animation"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-cyan-200 rounded-full opacity-30 floating-animation" style={{animationDelay: '2s'}}></div>
      <div className="absolute bottom-40 left-20 w-12 h-12 bg-orange-200 rounded-full opacity-25 floating-animation" style={{animationDelay: '4s'}}></div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="fade-in-up flex flex-col items-center">
            <Logo size="lg" className="mb-6" />
            <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl text-center">
              <span className="gradient-text">UVAMAI</span><br />
              <span className="text-3xl sm:text-4xl lg:text-5xl text-gray-700 font-medium">Simple Stories. Profound Solutions.</span>
            </h1>
          </div>
          
          <div className="mt-8 fade-in-up" style={{animationDelay: '0.2s'}}>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-700 min-h-[3rem]">
              Empowering businesses with{" "}
              <span className="gradient-text border-r-2 border-blue-600">
                {displayText}
              </span>
            </div>
          </div>
          
          <div className="mt-8 fade-in-up" style={{animationDelay: '0.4s'}}>
            <p className="text-xl leading-8 text-gray-600 max-w-3xl mx-auto">
              Transform your business with cutting-edge technology solutions. From AI and machine learning to cloud infrastructure and cybersecurity, we deliver comprehensive IT services that drive innovation and growth.
            </p>
            <div className="mt-6 text-lg text-gray-500 max-w-2xl mx-auto">
              <em>"UVAMAI" - Where ancient wisdom meets modern technology</em>
            </div>
          </div>
          
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 fade-in-up" style={{animationDelay: '0.6s'}}>
            <a
              href="#services"
              className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white gradient-bg rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Explore Our Services
              <ChevronDownIcon className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
            </a>
            
            <a
              href="#demo"
              className="group flex items-center gap-3 px-8 py-4 text-lg font-semibold text-gray-900 bg-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-gray-200"
            >
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full group-hover:bg-blue-200 transition-colors">
                <PlayIcon className="h-6 w-6 text-blue-600 ml-1" />
              </div>
              Watch Demo
            </a>
          </div>
          
          <div className="mt-16 fade-in-up" style={{animationDelay: '0.8s'}}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
              <div className="col-span-2 md:col-span-4 text-center">
                <div className="text-sm text-gray-500 mb-6">Trusted by 50+ companies across 15+ countries</div>
              </div>
              <div className="flex justify-center">
                <div className="bg-gray-100 px-4 py-2 rounded-lg text-gray-600 font-medium">Healthcare</div>
              </div>
              <div className="flex justify-center">
                <div className="bg-gray-100 px-4 py-2 rounded-lg text-gray-600 font-medium">Finance</div>
              </div>
              <div className="flex justify-center">
                <div className="bg-gray-100 px-4 py-2 rounded-lg text-gray-600 font-medium">Manufacturing</div>
              </div>
              <div className="flex justify-center">
                <div className="bg-gray-100 px-4 py-2 rounded-lg text-gray-600 font-medium">Technology</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDownIcon className="h-6 w-6 text-gray-400" />
      </div>
    </div>
  );
}