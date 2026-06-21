"use client";

const industries = [
  {
    name: "Healthcare",
    icon: "🏥",
    description: "Medical institutions & health tech companies"
  },
  {
    name: "Financial Services",
    icon: "🏦",
    description: "Banks, fintech & insurance companies"
  },
  {
    name: "Manufacturing",
    icon: "🏭",
    description: "Industrial & manufacturing enterprises"
  },
  {
    name: "Technology",
    icon: "💻",
    description: "Software companies & tech startups"
  },
  {
    name: "Retail & E-commerce",
    icon: "🛒",
    description: "Online & offline retail businesses"
  },
  {
    name: "Education",
    icon: "🎓",
    description: "Educational institutions & EdTech"
  }
];

export default function TrustedBy() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Trusted Across Industries
          </h2>
          <p className="text-lg text-gray-600">
            Serving 50+ companies across 15+ countries in diverse sectors
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="text-center">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {industry.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {industry.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {industry.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold gradient-text mb-2">50+</div>
                <div className="text-gray-600 text-sm">Happy Clients</div>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text mb-2">15+</div>
                <div className="text-gray-600 text-sm">Countries</div>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text mb-2">500+</div>
                <div className="text-gray-600 text-sm">Projects</div>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text mb-2">99.9%</div>
                <div className="text-gray-600 text-sm">Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}