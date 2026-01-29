import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Star, ArrowRight, Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Code2 } from 'lucide-react';

const allCourses = [
  {
    id: 'manual-testing-masterclass',
    level: 'Beginner',
    duration: '2.5 months',
    title: 'Manual Testing Masterclass',
    description: 'Complete guide to master Manual Testing with JIRA, SQL, API Testing and real-world projects.',
    price: '3,999',
    originalPrice: '39,999',
    rating: 5.0,
    image: '/course-manual.jpg',
  },
  {
    id: 'api-testing-postman',
    level: 'Intermediate',
    duration: '1.5 months',
    title: 'API Testing with Postman',
    description: 'Learn how to test APIs using Postman with real-world examples and projects.',
    price: '4,999',
    originalPrice: '29,999',
    rating: 5.0,
    image: '/course-api.jpg',
  },
  {
    id: 'automation-testing-java',
    level: 'Advanced',
    duration: '4 months',
    title: 'Automation Testing with Java',
    description: 'Master Selenium WebDriver, TestNG, Maven and become a SDET from zero to hero.',
    price: '9,999',
    originalPrice: '49,999',
    rating: 5.0,
    image: '/course-automation.jpg',
  },
  {
    id: 'performance-testing-jmeter',
    level: 'Intermediate',
    duration: '2 months',
    title: 'Performance Testing with JMeter',
    description: 'Learn how to perform load testing, stress testing, and performance optimization using Apache JMeter.',
    price: '16,999',
    originalPrice: '42,999',
    rating: 5.0,
    image: '/course-automation.jpg',
  },
  {
    id: 'mobile-app-testing',
    level: 'Intermediate',
    duration: '2 months',
    title: 'Mobile App Testing',
    description: 'Comprehensive guide to testing mobile applications on iOS and Android platforms using industry-standard tools.',
    price: '12,999',
    originalPrice: '32,999',
    rating: 5.0,
    image: '/course-manual.jpg',
  },
  {
    id: 'devops-for-testers',
    level: 'Advanced',
    duration: '3 months',
    title: 'DevOps for Testers',
    description: 'Learn CI/CD pipelines, Docker, Jenkins, and how to integrate automated tests into the DevOps workflow.',
    price: '21,999',
    originalPrice: '54,999',
    rating: 5.0,
    image: '/course-api.jpg',
  },
];

const levels = ['Beginner', 'Intermediate', 'Advanced'];
const durations = ['Less than 2 months', '2-3 months', 'More than 3 months'];
const priceRanges = ['Under ₹10,000', '₹10,000 - ₹20,000', 'Above ₹20,000'];

export default function CoursesPage() {
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [selectedDurations, setSelectedDurations] = useState<string[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const toggleFilter = (value: string, selected: string[], setSelected: (values: string[]) => void) => {
    if (selected.includes(value)) {
      setSelected(selected.filter((v) => v !== value));
    } else {
      setSelected([...selected, value]);
    }
  };

  const clearFilters = () => {
    setSelectedLevels([]);
    setSelectedDurations([]);
    setSelectedPriceRanges([]);
  };

  const filteredCourses = allCourses.filter((course) => {
    if (selectedLevels.length > 0 && !selectedLevels.includes(course.level)) return false;
    if (selectedDurations.length > 0) {
      const months = parseFloat(course.duration);
      const matchesDuration = selectedDurations.some((d) => {
        if (d === 'Less than 2 months') return months < 2;
        if (d === '2-3 months') return months >= 2 && months <= 3;
        if (d === 'More than 3 months') return months > 3;
        return false;
      });
      if (!matchesDuration) return false;
    }
    if (selectedPriceRanges.length > 0) {
      const price = parseInt(course.price.replace(',', ''));
      const matchesPrice = selectedPriceRanges.some((p) => {
        if (p === 'Under ₹10,000') return price < 10000;
        if (p === '₹10,000 - ₹20,000') return price >= 10000 && price <= 20000;
        if (p === 'Above ₹20,000') return price > 20000;
        return false;
      });
      if (!matchesPrice) return false;
    }
    return true;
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
            Our Courses
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Comprehensive training programs designed to transform you into a skilled testing professional
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden">
            <Button
              variant="outline"
              className="w-full flex items-center justify-center gap-2"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
            >
              <Filter className="w-4 h-4" />
              Filters
              {(selectedLevels.length + selectedDurations.length + selectedPriceRanges.length > 0) && (
                <span className="bg-yellow-400 text-[#0a1628] text-xs font-bold px-2 py-0.5 rounded-full">
                  {selectedLevels.length + selectedDurations.length + selectedPriceRanges.length}
                </span>
              )}
            </Button>
          </div>

          {/* Filters Sidebar */}
          <div className={`lg:w-64 flex-shrink-0 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-[#0a1628]">Filters</h3>
                {(selectedLevels.length + selectedDurations.length + selectedPriceRanges.length > 0) && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-yellow-600 hover:text-yellow-700 flex items-center gap-1"
                  >
                    <X className="w-3 h-3" />
                    Clear
                  </button>
                )}
              </div>

              {/* Level Filter */}
              <div className="mb-6">
                <h4 className="font-semibold text-[#0a1628] mb-3">Level</h4>
                <div className="space-y-2">
                  {levels.map((level) => (
                    <label key={level} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={selectedLevels.includes(level)}
                        onCheckedChange={() => toggleFilter(level, selectedLevels, setSelectedLevels)}
                      />
                      <span className="text-sm text-gray-600">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Duration Filter */}
              <div className="mb-6">
                <h4 className="font-semibold text-[#0a1628] mb-3">Duration</h4>
                <div className="space-y-2">
                  {durations.map((duration) => (
                    <label key={duration} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={selectedDurations.includes(duration)}
                        onCheckedChange={() => toggleFilter(duration, selectedDurations, setSelectedDurations)}
                      />
                      <span className="text-sm text-gray-600">{duration}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div>
                <h4 className="font-semibold text-[#0a1628] mb-3">Price Range</h4>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <label key={range} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={selectedPriceRanges.includes(range)}
                        onCheckedChange={() => toggleFilter(range, selectedPriceRanges, setSelectedPriceRanges)}
                      />
                      <span className="text-sm text-gray-600">{range}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Course Grid */}
          <div className="flex-1">
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-yellow-400 text-[#0a1628] text-xs font-bold px-3 py-1 rounded-full">
                        {course.level}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="bg-[#0a1628] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {course.duration}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-[#0a1628] mb-2">{course.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>

                    {/* Price & Rating */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-[#0a1628]">₹{course.price}</span>
                        <span className="text-sm text-gray-400 line-through">₹{course.originalPrice}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold">{course.rating}</span>
                      </div>
                    </div>

                    {/* CTA */}
                    <Button
                      className="w-full bg-[#0a1628] hover:bg-yellow-400 hover:text-[#0a1628] text-white font-semibold"
                      asChild
                    >
                      <Link to={`/courses/${course.id}`}>
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {filteredCourses.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No courses match your filters. Try adjusting your criteria.</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={clearFilters}
                >
                  Clear Filters
                </Button>
              </div>
            )}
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
