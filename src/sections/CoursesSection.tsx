import { Star, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const courses = [
  {
    level: 'Beginner',
    duration: '2.5 months',
    title: 'Manual Testing Masterclass',
    description:
      'Complete guide to master Manual Testing with JIRA, SQL, API Testing and real-world projects.',
    price: '3,999',
    originalPrice: '39,999',
    rating: 5.0,
    image: '/course-manual.jpg',
  },
  {
    level: 'Intermediate',
    duration: '1.5 months',
    title: 'API Testing with Postman',
    description:
      'Learn how to test APIs using Postman with real-world examples and projects.',
    price: '4,999',
    originalPrice: '29,999',
    rating: 5.0,
    image: '/course-api.jpg',
  },
  {
    level: 'Advanced',
    duration: '4 months',
    title: 'Automation Testing with Java',
    description:
      'Master Selenium WebDriver, TestNG, Maven and become a SDET from zero to hero.',
    price: '9,999',
    originalPrice: '49,999',
    rating: 5.0,
    image: '/course-automation.jpg',
  },
];

export default function CoursesSection() {
  return (
    <section id="courses" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a1628]">
            Our Courses
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Learn in-demand testing skills through our comprehensive courses designed to make you job-ready with real-world projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border border-gray-100 group"
            >
              {/* Course Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-yellow-400 text-[#0a1628] text-xs font-bold px-3 py-1 rounded-full">
                    {course.level}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-[#0a1628] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {course.duration}
                  </span>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-[#0a1628] group-hover:text-yellow-600 transition-colors">
                  {course.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2">
                  {course.description}
                </p>

                {/* Price & Rating */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-[#0a1628]">
                      ₹{course.price}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      ₹{course.originalPrice}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold text-[#0a1628]">
                      {course.rating}
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <Button
                  className="w-full bg-[#0a1628] hover:bg-yellow-400 hover:text-[#0a1628] text-white font-semibold py-3 rounded-xl transition-all group/btn"
                >
                  <span>Enroll Now</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            size="lg"
            className="bg-yellow-400 hover:bg-yellow-300 text-[#0a1628] font-bold px-8 py-6 text-lg rounded-xl transition-all hover:scale-105"
          >
            Explore All Courses
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
