"use client";

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "The Future of AI in Healthcare: Transforming Patient Care",
      excerpt: "Explore how artificial intelligence is revolutionizing healthcare delivery and improving patient outcomes worldwide.",
      image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=250&fit=crop&q=80",
      author: "Dr. Priya Sharma",
      date: "2024-12-15",
      readTime: "5 min read",
      category: "AI & Healthcare"
    },
    {
      id: 2,
      title: "Cloud Migration Strategies for Enterprise Success",
      excerpt: "Learn the best practices and strategies for successful cloud migration that drives business growth and efficiency.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop&q=80",
      author: "Rajesh Kumar",
      date: "2024-12-10",
      readTime: "7 min read",
      category: "Cloud Computing"
    },
    {
      id: 3,
      title: "Cybersecurity in the Age of Remote Work",
      excerpt: "Discover essential cybersecurity measures to protect your organization in today's distributed work environment.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop&q=80",
      author: "Sarah Mitchell",
      date: "2024-12-05",
      readTime: "6 min read",
      category: "Cybersecurity"
    }
  ];

  return (
    <div className="py-24 sm:py-32 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-base font-semibold leading-7 gradient-text uppercase tracking-wide">Latest Insights</h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            From Our Blog
          </p>
          <p className="mt-6 text-xl leading-8 text-gray-600">
            Stay updated with the latest trends, insights, and innovations in technology and digital transformation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/400x250/0066ff/ffffff?text=UVAMAI+Blog';
                  }}
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <span>{post.author}</span>
                  <span className="mx-2">•</span>
                  <span>{post.date}</span>
                  <span className="mx-2">•</span>
                  <span>{post.readTime}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors inline-flex items-center">
                  Read More
                  <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="gradient-bg text-white px-8 py-4 rounded-full font-semibold hover:opacity-90 transition-opacity transform hover:scale-105 duration-300">
            View All Articles
          </button>
        </div>
      </div>
    </div>
  );
}