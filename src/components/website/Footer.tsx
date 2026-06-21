import { 
  MapPinIcon, 
  EnvelopeIcon, 
  PhoneIcon,
  GlobeAltIcon
} from "@heroicons/react/24/outline";
import Logo from "./Logo";

export default function Footer() {
  const services = [
    "AI & Machine Learning",
    "Cloud & Infrastructure", 
    "Web & Mobile Development",
    "Enterprise Solutions",
    "Digital Transformation",
    "Managed Services"
  ];

  const locations = [
    "Chennai, India",
    "Bangalore, India",
    "Gujarat, India",
    "Singapore",
    "Brisbane, Australia",
    "Sydney, Australia",
    "Guadalajara, Mexico"
  ];

  return (
    <footer className="bg-gray-900">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <Logo size="md" className="mr-3" />
              <div className="text-2xl font-bold gradient-text">UVAMAI</div>
            </div>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              Simple Stories. Profound Solutions.<br />
              Bridging wisdom and innovation with NextGen Technology, 
              Tradition, and Trust.
            </p>
            <div className="space-y-3">
              <div className="flex items-center text-gray-400 text-sm">
                <EnvelopeIcon className="h-4 w-4 mr-2" />
                <span>info@uvam.ai</span>
              </div>
              <div className="flex items-center text-gray-400 text-sm">
                <PhoneIcon className="h-4 w-4 mr-2" />
                <span>+61 489 222 678</span>
              </div>
              <div className="flex items-center text-gray-400 text-sm">
                <GlobeAltIcon className="h-4 w-4 mr-2" />
                <span>24/7 Global Support</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-6">Our Services</h3>
            <ul className="space-y-2">
              {services.slice(0, 6).map((service) => (
                <li key={service}>
                  <a href="#services" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                    {service}
                  </a>
                </li>
              ))}
              <li>
                <a href="#services" className="text-blue-400 hover:text-blue-300 text-sm transition-colors duration-200">
                  View All Services →
                </a>
              </li>
            </ul>
          </div>

          {/* Global Presence */}
          <div>
            <h3 className="text-white font-semibold mb-6">Global Presence</h3>
            <ul className="space-y-2">
              {locations.map((location) => (
                <li key={location} className="flex items-center text-gray-400 text-sm">
                  <MapPinIcon className="h-3 w-3 mr-2 flex-shrink-0" />
                  <span>{location}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                  Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                  Contact
                </a>
              </li>

              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="text-center md:text-left">
              <p className="text-xs text-gray-400">
                &copy; 2025 UVAMAI Technology Services. All rights reserved.
              </p>
              <p className="text-xs text-gray-500 mt-1">
                "UVAMAI" - Tamil for "Parables" - Where technology meets timeless wisdom
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex justify-center md:justify-end space-x-6">
              <div className="text-xs text-gray-400">
                Serving 15+ countries worldwide
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}