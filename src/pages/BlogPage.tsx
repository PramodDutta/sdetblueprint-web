import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Clock, ArrowRight, Tag, Code2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const blogPosts = [
  {
    id: 1,
    title: 'Top 10 Test Automation Best Practices for 2025',
    excerpt: 'Discover the latest test automation practices that are helping QA teams deliver better software faster in 2025.',
    category: 'Automation',
    date: 'May 15, 2025',
    readTime: '8 min read',
    author: 'Priya Patel',
    image: '/course-automation.jpg',
  },
  {
    id: 2,
    title: 'The Ultimate Guide to API Testing with Postman',
    excerpt: 'A comprehensive guide to mastering API testing using Postman, from basic requests to advanced test scripts and CI/CD integration.',
    category: 'API Testing',
    date: 'May 10, 2025',
    readTime: '12 min read',
    author: 'Rahul Sharma',
    image: '/course-api.jpg',
  },
  {
    id: 3,
    title: 'How to Build an Effective Test Automation Framework',
    excerpt: 'Learn the architecture, design patterns, and best practices for building a scalable and maintainable test automation framework.',
    category: 'Frameworks',
    date: 'May 5, 2025',
    readTime: '15 min read',
    author: 'Vikram Mehta',
    image: '/course-automation.jpg',
  },
  {
    id: 4,
    title: 'Manual vs Automated Testing: When to Use Each Approach',
    excerpt: 'A balanced look at the strengths and weaknesses of manual and automated testing, and how to determine which approach is best for your project.',
    category: 'Testing Strategy',
    date: 'April 28, 2025',
    readTime: '10 min read',
    author: 'Neha Gupta',
    image: '/course-manual.jpg',
  },
  {
    id: 5,
    title: 'Selenium 5.0: What\'s New and Improved',
    excerpt: 'Explore the latest features and improvements in Selenium 5.0 that make web automation even more powerful.',
    category: 'Tools & Frameworks',
    date: 'April 15, 2025',
    readTime: '7 min read',
    author: 'Amit Kumar',
    image: '/course-automation.jpg',
  },
  {
    id: 6,
    title: 'Test-Driven Development for QA Engineers',
    excerpt: 'Understanding TDD from a QA perspective and how it can improve your testing workflow and software quality.',
    category: 'Testing Strategy',
    date: 'April 8, 2025',
    readTime: '9 min read',
    author: 'Rajesh Verma',
    image: '/course-manual.jpg',
  },
];

const categories = [
  { name: 'Automation', count: 24 },
  { name: 'Manual Testing', count: 18 },
  { name: 'API Testing', count: 12 },
  { name: 'Performance Testing', count: 9 },
  { name: 'Mobile Testing', count: 7 },
  { name: 'Testing Strategy', count: 15 },
  { name: 'Tools & Frameworks', count: 20 },
];

const popularPosts = [
  { title: 'Selenium 5.0: What\'s New and Improved', date: 'April 15, 2025' },
  { title: 'Test-Driven Development for QA Engineers', date: 'April 8, 2025' },
  { title: 'The Rise of AI in Software Testing', date: 'March 30, 2025' },
  { title: 'Cypress vs Playwright: A Detailed Comparison', date: 'March 22, 2025' },
];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? post.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#0a1628] border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-lg bg-yellow-400 group-hover:bg-yellow-300 transition-colors">
                <Code2 className="w-5 h-5 md:w-6 md:h-6 text-[#0a1628]" />
              </div>
              <span className="text-lg md:text-xl font-bold text-white">
                SDET<span className="text-yellow-400">Blueprint</span>
              </span>
            </Link>
            <Link
              to="/"
              className="flex items-center gap-2 text-gray-300 hover:text-yellow-400 transition-colors"
            >
              <span className="text-sm font-medium">Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="bg-[#0a1628] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            SDETBlueprint Blog
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Stay updated with the latest trends, tips, and insights in software testing and quality assurance
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-2/5">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-48 md:h-full object-cover"
                      />
                    </div>
                    <div className="md:w-3/5 p-6">
                      <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                        <span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded text-xs font-medium">
                          {post.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-[#0a1628] mb-2 hover:text-yellow-600 transition-colors cursor-pointer">
                        {post.title}
                      </h2>
                      <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-medium">
                            {post.author.charAt(0)}
                          </div>
                          <span>By {post.author}</span>
                        </div>
                        <button className="flex items-center gap-1 text-yellow-600 hover:text-yellow-700 font-medium text-sm">
                          Read More
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No articles found matching your criteria.</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Search */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-[#0a1628] mb-4">Search</h3>
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-[#0a1628] mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.name}
                    onClick={() => setSelectedCategory(selectedCategory === category.name ? null : category.name)}
                    className={`w-full flex items-center justify-between py-2 px-3 rounded-lg transition-colors ${
                      selectedCategory === category.name
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'hover:bg-gray-100 text-gray-600'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      {category.name}
                    </span>
                    <span className="text-sm">{category.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Popular Posts */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-[#0a1628] mb-4">Popular Posts</h3>
              <div className="space-y-4">
                {popularPosts.map((post, index) => (
                  <div key={index} className="group cursor-pointer">
                    <h4 className="text-sm font-medium text-[#0a1628] group-hover:text-yellow-600 transition-colors line-clamp-2">
                      {post.title}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-[#0a1628] rounded-xl p-6 text-white">
              <h3 className="font-bold mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-gray-300 text-sm mb-4">
                Stay updated with our latest articles, tips, and testing insights.
              </p>
              <Input
                type="email"
                placeholder="Your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 mb-3"
              />
              <Button className="w-full bg-yellow-400 hover:bg-yellow-300 text-[#0a1628] font-bold">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#0a1628] border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-yellow-400 group-hover:bg-yellow-300 transition-colors">
                <Code2 className="w-4 h-4 text-[#0a1628]" />
              </div>
              <span className="text-lg font-bold text-white">
                SDET<span className="text-yellow-400">Blueprint</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm">
              ©2025 SDETBlueprint, All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
