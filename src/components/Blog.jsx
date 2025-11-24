import React from 'react';
import { Calendar, User, Clock, ArrowRight, Search, Tag, Share2 } from 'lucide-react';

function Blog() {
  const featuredPost = {
    title: 'The Future of Web Development: Trends to Watch in 2024',
    excerpt: 'Explore the latest trends shaping the web development landscape, from AI integration to progressive web apps and beyond.',
    image: '🚀',
    author: 'Alex Johnson',
    date: 'Dec 15, 2024',
    readTime: '8 min read',
    category: 'Web Development',
    featured: true
  };

  const posts = [
    {
      title: 'Why Website Speed Matters More Than Ever in 2024',
      excerpt: 'Learn how page loading times impact user experience, SEO, and conversion rates in todays competitive digital landscape.',
      image: '⚡',
      author: 'Sarah Miller',
      date: 'Dec 12, 2024',
      readTime: '6 min read',
      category: 'Performance'
    },
    {
      title: 'Mobile-First Design: Best Practices and Strategies',
      excerpt: 'Discover why mobile-first design is crucial and how to implement it effectively in your web projects.',
      image: '📱',
      author: 'Mike Chen',
      date: 'Dec 8, 2024',
      readTime: '10 min read',
      category: 'Design'
    },
    {
      title: 'SEO Fundamentals Every Website Owner Should Know',
      excerpt: 'Essential SEO strategies that can help improve your websites visibility and drive organic traffic.',
      image: '🔍',
      author: 'Emily Davis',
      date: 'Dec 5, 2024',
      readTime: '12 min read',
      category: 'SEO'
    },
    {
      title: 'Choosing the Right Tech Stack for Your Project',
      excerpt: 'A comprehensive guide to selecting the perfect technology stack based on your project requirements and goals.',
      image: '💻',
      author: 'Alex Johnson',
      date: 'Dec 1, 2024',
      readTime: '15 min read',
      category: 'Development'
    },
    {
      title: 'The Psychology of Color in Web Design',
      excerpt: 'How color choices influence user behavior, brand perception, and conversion rates on your website.',
      image: '🎨',
      author: 'Sarah Miller',
      date: 'Nov 28, 2024',
      readTime: '7 min read',
      category: 'Design'
    },
    {
      title: 'Website Security: Protecting Your Digital Assets',
      excerpt: 'Essential security measures every website owner should implement to protect against cyber threats.',
      image: '🛡️',
      author: 'Mike Chen',
      date: 'Nov 25, 2024',
      readTime: '9 min read',
      category: 'Security'
    }
  ];

  const categories = [
    'All Topics',
    'Web Development',
    'Design',
    'SEO',
    'Performance',
    'Security',
    'Business'
  ];

  const popularTags = [
    'React', 'NextJS', 'SEO', 'Performance', 'UX Design', 'E-commerce',
    'Responsive', 'Accessibility', 'WordPress', 'JavaScript', 'CSS', 'Hosting'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-purple-900 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              WebSheba <span className="text-cyan-400">Blog</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              Insights, tips, and trends in web development, design, and digital strategy.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles..."
                className="w-full pl-12 pr-4 py-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl p-8 text-white">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm font-semibold mb-4">
                  Featured Post
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  {featuredPost.title}
                </h2>
                <p className="text-cyan-100 text-lg mb-6">
                  {featuredPost.excerpt}
                </p>
                <div className="flex flex-wrap items-center gap-6 text-cyan-100 mb-6">
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    <span>{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{featuredPost.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
                <button className="bg-white text-cyan-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
                  Read Article <ArrowRight size={16} />
                </button>
              </div>
              <div className="text-8xl flex items-center justify-center">
                {featuredPost.image}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Categories */}
              <div className="bg-white rounded-xl p-6 shadow-lg mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category, index) => (
                    <button
                      key={index}
                      className="block w-full text-left px-3 py-2 rounded-lg hover:bg-cyan-50 hover:text-cyan-600 transition-colors duration-200"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Popular Tags */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Popular Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-cyan-100 hover:text-cyan-700 cursor-pointer transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Blog Posts */}
            <div className="lg:col-span-3">
              <div className="grid md:grid-cols-2 gap-8">
                {posts.map((post, index) => (
                  <article key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                    <div className="bg-gradient-to-br from-cyan-400 to-blue-500 h-48 flex items-center justify-center text-6xl">
                      {post.image}
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center gap-4 mb-3">
                        <span className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-sm font-semibold">
                          {post.category}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-cyan-600 transition-colors">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <User size={14} />
                            <span>{post.author}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar size={14} />
                            <span>{post.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={14} />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <button className="text-cyan-600 hover:text-cyan-700 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
                          Read More <ArrowRight size={16} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <Share2 size={16} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Load More Button */}
              <div className="text-center mt-12">
                <button className="bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                  Load More Articles
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-cyan-500 to-blue-600">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stay Updated with Web Development Trends
            </h2>
            <p className="text-cyan-100 text-lg mb-8">
              Get the latest articles, tips, and insights delivered directly to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
              <button className="bg-white text-cyan-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition-colors duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Blog;