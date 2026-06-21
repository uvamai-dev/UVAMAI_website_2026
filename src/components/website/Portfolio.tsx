"use client";

import { useState, useMemo, useEffect } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

const projects = [
  {
    id: 1,
    title: "AI-Powered Healthcare Management System",
    category: "Healthcare",
    description: "Comprehensive healthcare platform with AI diagnostics, patient monitoring, and predictive analytics for improved health outcomes.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
    technologies: ["React", "Python", "TensorFlow", "AWS", "MongoDB"],
    results: "40% faster diagnosis, 60% improved patient outcomes, 25% cost reduction",
    client: "MedTech Solutions",
    duration: "8 months"
  },
  {
    id: 2,
    title: "Enterprise Resource Planning (ERP) Solution",
    category: "Enterprise",
    description: "Complete ERP implementation with supply chain management, HR, and financial modules for global manufacturing company.",
    image: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=600&h=400&fit=crop",
    technologies: ["Angular", "Node.js", "PostgreSQL", "Docker", "Kubernetes"],
    results: "50% improvement in operational efficiency, $3M annual savings",
    client: "Global Manufacturing Corp",
    duration: "12 months"
  },
  {
    id: 3,
    title: "Cloud Migration & Digital Transformation",
    category: "Cloud",
    description: "Complete cloud migration from legacy systems to AWS with microservices architecture and DevOps implementation.",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop",
    technologies: ["AWS", "Docker", "Kubernetes", "Terraform", "Jenkins"],
    results: "70% reduction in infrastructure costs, 99.9% uptime achieved",
    client: "TechCorp International",
    duration: "6 months"
  },

  {
    id: 5,
    title: "Mobile Banking Application",
    category: "Mobile",
    description: "Next-generation mobile banking app with biometric authentication, AI-powered insights, and seamless user experience.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
    technologies: ["React Native", "Node.js", "MongoDB", "AI/ML", "Biometrics"],
    results: "4.9★ app rating, 200% increase in digital transactions",
    client: "Digital Bank Solutions",
    duration: "10 months"
  },

];

const categories = ["All", "Healthcare", "Enterprise", "Cloud", "Mobile"];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentProject, setCurrentProject] = useState(0);

  const filteredProjects = useMemo(() => {
    return activeCategory === "All" 
      ? projects 
      : projects.filter(project => project.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    setCurrentProject(0);
  }, [filteredProjects.length]);

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % filteredProjects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  return (
    <div id="portfolio" className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-base font-semibold leading-7 gradient-text uppercase tracking-wide">Our Work</h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Success Stories
          </p>
          <p className="mt-6 text-xl leading-8 text-gray-600">
            Discover how we've transformed businesses across industries with innovative technology solutions.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setCurrentProject(0);
              }}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? 'gradient-bg text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:scale-105'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Project Carousel */}
        {filteredProjects.length > 0 ? (
        <div className="relative">
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <div className="relative h-96 lg:h-[500px]">
              <img
                src={filteredProjects[currentProject]?.image}
                alt={filteredProjects[currentProject]?.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/600x400/0066ff/ffffff?text=UVAMAI+Project';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="max-w-2xl">
                  <div className="inline-block px-3 py-1 bg-blue-600 rounded-full text-sm font-semibold mb-4">
                    {filteredProjects[currentProject]?.category}
                  </div>
                  <h3 className="text-3xl font-bold mb-4">
                    {filteredProjects[currentProject]?.title}
                  </h3>
                  <p className="text-lg mb-6 opacity-90">
                    {filteredProjects[currentProject]?.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {filteredProjects[currentProject]?.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-white/20 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="text-yellow-400 font-semibold mb-2">
                    ✨ {filteredProjects[currentProject]?.results}
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm opacity-80">
                    <span>Client: {filteredProjects[currentProject]?.client}</span>
                    <span>•</span>
                    <span>Duration: {filteredProjects[currentProject]?.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevProject}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-all duration-300 hover:scale-110"
          >
            <ChevronLeftIcon className="h-6 w-6 text-gray-600" />
          </button>
          
          <button
            onClick={nextProject}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-all duration-300 hover:scale-110"
          >
            <ChevronRightIcon className="h-6 w-6 text-gray-600" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 gap-2">
            {filteredProjects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentProject(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentProject ? 'bg-blue-600 scale-125' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No projects found for this category.</p>
          </div>
        )}

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { number: "500+", label: "Projects Completed" },
            { number: "50+", label: "Happy Clients" },
            { number: "15+", label: "Countries Served" },
            { number: "99.9%", label: "Uptime Guarantee" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}