import { Link } from 'react-router-dom';
import { Star, Play, ArrowRight, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    name: 'Aisha Patel',
    role: 'SDET at Microsoft',
    image: '/testimonial-1.jpg',
    content: 'SDETBlueprint helped me transition from manual to automation testing. The live projects and instructor support were amazing. I landed a job at Microsoft within 2 months of completing the course!',
    rating: 5,
    company: 'Microsoft',
  },
  {
    name: 'David Kim',
    role: 'QA Engineer at Google',
    image: '/testimonial-2.jpg',
    content: "The API automation course was exactly what I needed to advance my career. The instructor's approach to teaching complex concepts in a simple way is outstanding. Highly recommend it!",
    rating: 5,
    company: 'Google',
  },
  {
    name: 'Sarah Johnson',
    role: 'Test Lead at Amazon',
    image: '/testimonial-3.jpg',
    content: "I was a complete beginner when I joined SDETBlueprint. The Manual Testing course gave me a solid foundation and the hands-on projects prepared me for real-world scenarios. Now I'm leading a QA team!",
    rating: 5,
    company: 'Amazon',
  },
  {
    name: 'Mike Robertson',
    role: 'Automation Engineer at Meta',
    image: '/testimonial-4.jpg',
    content: "The Selenium with Java course was comprehensive and practical. I particularly appreciated the emphasis on framework design and best practices. It's been instrumental in my career growth.",
    rating: 5,
    company: 'Meta',
  },
  {
    name: 'Priya Sharma',
    role: 'Senior QA at Flipkart',
    image: '/testimonial-1.jpg',
    content: 'The DevOps for Testers course transformed my understanding of CI/CD pipelines. I can now confidently integrate automated tests into our deployment pipeline. Thank you SDETBlueprint!',
    rating: 5,
    company: 'Flipkart',
  },
  {
    name: 'Rajesh Kumar',
    role: 'SDET at Adobe',
    image: '/testimonial-2.jpg',
    content: 'Best investment I made in my career! The course structure, real-world projects, and mentor support are unmatched. I went from zero coding knowledge to building automation frameworks.',
    rating: 5,
    company: 'Adobe',
  },
  {
    name: 'Neha Gupta',
    role: 'QA Manager at Infosys',
    image: '/testimonial-3.jpg',
    content: 'SDETBlueprint courses helped me upskill my entire team. The practical approach and industry-relevant content made the learning experience exceptional.',
    rating: 5,
    company: 'Infosys',
  },
  {
    name: 'Vikram Mehta',
    role: 'Test Architect at Wipro',
    image: '/testimonial-4.jpg',
    content: 'The performance testing course with JMeter was exactly what I needed. The instructor explained complex concepts in a way that was easy to understand and implement.',
    rating: 5,
    company: 'Wipro',
  },
];

const stats = [
  { value: '500+', label: 'Students Trained' },
  { value: '95%', label: 'Success Rate' },
  { value: '50+', label: 'Hiring Partners' },
  { value: '4.9/5', label: 'Average Rating' },
];

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-white">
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
      <div className="bg-[#0a1628] py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Student Success Stories
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Hear from our successful students who have transformed their careers with SDETBlueprint. 
            These testimonials reflect the real experiences of professionals who have taken our courses.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-yellow-400 py-8 -mt-4 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl md:text-4xl font-bold text-[#0a1628]">{stat.value}</div>
                <div className="text-sm text-[#0a1628]/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0a1628] mb-4">
            What Our Students Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from our successful students who transformed their careers with SDETBlueprint courses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-100"
            >
              {/* Video Thumbnail */}
              <div className="relative h-40 overflow-hidden bg-gray-900">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 text-[#0a1628] ml-1" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 space-y-3">
                <div>
                  <h3 className="font-bold text-[#0a1628]">{testimonial.name}</h3>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>

                {/* Rating */}
                <div className="flex gap-0.5">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-gray-600 text-sm line-clamp-4">
                  {testimonial.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0a1628] mb-4">
            Join Our Success Stories
          </h2>
          <p className="text-gray-600 mb-8">
            Take the first step towards transforming your career in software testing. 
            Enroll in one of our courses today and become part of our growing community of successful SDETs.
          </p>
          <Button
            size="lg"
            className="bg-yellow-400 hover:bg-yellow-300 text-[#0a1628] font-bold px-8"
            asChild
          >
            <Link to="/courses">
              Browse Our Courses
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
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
