"use client";

import { useState } from "react";
import { PlayIcon, XMarkIcon } from "@heroicons/react/24/outline";

const demoVideos = [
  {
    id: 1,
    title: "UVAMAI Introduction",
    description: "Discover how UVAMAI transforms businesses with AI-powered solutions",
    thumbnail: "/uv-logo.png",
    videoUrl: "/videos/uvamai-intro.mp4",
    category: "Company Overview"
  },
  {
    id: 2,
    title: "AI Revolutionizes Healthcare",
    description: "See how our AI solutions are transforming healthcare delivery and patient outcomes",
    thumbnail: "/uv-logo.png",
    videoUrl: "/videos/ai-healthcare.mp4",
    category: "Healthcare Solutions"
  },
  {
    id: 3,
    title: "AI in Retail Business",
    description: "Explore how AI is revolutionizing retail operations and customer experience",
    thumbnail: "/uv-logo.png",
    videoUrl: "/videos/ai-retail.mp4",
    category: "Retail Solutions"
  }
];

export default function VideoDemo() {
  const [selectedVideo, setSelectedVideo] = useState<typeof demoVideos[0] | null>(null);

  return (
    <div className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-base font-semibold leading-7 gradient-text uppercase tracking-wide">
            Watch Demos
          </h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            See UVAMAI in Action
          </p>
          <p className="mt-6 text-xl leading-8 text-gray-600">
            Discover how UVAM.AI transforms businesses across industries with our innovative solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {demoVideos.map((video) => (
            <div
              key={video.id}
              className="group relative bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
              onClick={() => setSelectedVideo(video)}
            >
              <div className="aspect-video bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center relative">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-16 h-16 object-contain opacity-80"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <PlayIcon className="h-8 w-8 text-white ml-1" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="text-sm text-blue-600 font-semibold mb-2">{video.category}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{video.title}</h3>
                <p className="text-gray-600 text-sm">{video.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Video Modal */}
        {selectedVideo && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onKeyDown={(e) => e.key === 'Escape' && setSelectedVideo(null)}
            tabIndex={-1}
          >
            <div className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden">
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                aria-label="Close video"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
              
              <div className="aspect-video">
                <video
                  controls
                  autoPlay
                  className="w-full h-full"
                  poster="/uv-logo.png"
                >
                  <source src={selectedVideo.videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              
              <div className="p-6">
                <div className="text-sm text-blue-600 font-semibold mb-2">{selectedVideo.category}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedVideo.title}</h3>
                <p className="text-gray-600">{selectedVideo.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}