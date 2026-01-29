import { useParams, Link } from 'react-router-dom';
import { Clock, Check, Code2, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const coursesData: Record<string, {
  title: string;
  description: string;
  level: string;
  duration: string;
  lastUpdated: string;
  instructor: string;
  instructorRole: string;
  price: string;
  originalPrice: string;
  rating: number;
  image: string;
  modules: { title: string; hours: string; content?: string[] }[];
  includes: string[];
}> = {
  'manual-testing-masterclass': {
    title: 'Manual Testing Masterclass',
    description: 'Complete guide to master Manual Testing with JIRA, SQL, API Testing and real-world projects. This comprehensive course will take you from a complete beginner to a confident manual tester, ready to tackle real-world testing challenges.',
    level: 'Beginner',
    duration: '2.5 months',
    lastUpdated: 'May 2025',
    instructor: 'Vikram Singh',
    instructorRole: 'Senior QA Lead',
    price: '3,999',
    originalPrice: '39,999',
    rating: 5.0,
    image: '/course-manual.jpg',
    modules: [
      { title: 'Software Testing Fundamentals', hours: '8 hours', content: ['Introduction to Software Testing', 'Types of Testing', 'Testing Principles', 'SDLC and STLC'] },
      { title: 'Test Case Design Techniques', hours: '6 hours', content: ['Equivalence Partitioning', 'Boundary Value Analysis', 'Decision Table Testing', 'State Transition Testing'] },
      { title: 'JIRA for Test Management', hours: '5 hours', content: ['JIRA Basics', 'Creating Test Cases', 'Bug Reporting', 'Test Execution'] },
      { title: 'SQL for Testers', hours: '8 hours', content: ['SQL Basics', 'SELECT Queries', 'JOIN Operations', 'Database Testing'] },
      { title: 'API Testing Fundamentals', hours: '6 hours', content: ['REST API Concepts', 'HTTP Methods', 'Status Codes', 'Postman Basics'] },
      { title: 'Agile & Scrum', hours: '4 hours', content: ['Agile Methodology', 'Scrum Framework', 'Sprint Planning', 'Daily Standups'] },
      { title: 'Mobile Testing', hours: '5 hours', content: ['Mobile Testing Types', 'iOS vs Android Testing', 'Emulators vs Real Devices'] },
      { title: 'Real-World Projects', hours: '15 hours', content: ['E-commerce Testing Project', 'Banking Application Testing', 'Mobile App Testing Project'] },
    ],
    includes: [
      '8 detailed lessons',
      'Downloadable resources',
      'Practical assignments',
      'Real-world projects',
      '24/7 community support',
      'Certificate of completion',
    ],
  },
  'api-testing-postman': {
    title: 'API Testing with Postman',
    description: 'Learn how to test APIs using Postman with real-world examples and projects. Master REST API testing, create automated test suites, and integrate with CI/CD pipelines.',
    level: 'Intermediate',
    duration: '1.5 months',
    lastUpdated: 'May 2025',
    instructor: 'Rahul Sharma',
    instructorRole: 'API Testing Expert',
    price: '4,999',
    originalPrice: '29,999',
    rating: 5.0,
    image: '/course-api.jpg',
    modules: [
      { title: 'REST API Fundamentals', hours: '5 hours', content: ['REST Architecture', 'HTTP Methods', 'Status Codes', 'JSON & XML'] },
      { title: 'Postman Basics', hours: '6 hours', content: ['Postman Interface', 'Collections', 'Environments', 'Variables'] },
      { title: 'Request Types & Responses', hours: '5 hours', content: ['GET, POST, PUT, DELETE', 'Headers & Auth', 'Response Validation'] },
      { title: 'Test Scripts in Postman', hours: '7 hours', content: ['Writing Test Scripts', 'Assertions', 'Chaining Requests', 'Data-Driven Testing'] },
      { title: 'API Automation', hours: '8 hours', content: ['Collection Runner', 'Newman CLI', 'CI/CD Integration', 'Report Generation'] },
      { title: 'Advanced Topics', hours: '6 hours', content: ['OAuth & JWT', 'Mock Servers', 'Monitoring', 'Documentation'] },
      { title: 'Real-World Projects', hours: '10 hours', content: ['E-commerce API Testing', 'Payment Gateway Testing', 'Social Media API Testing'] },
    ],
    includes: [
      '7 detailed lessons',
      'Downloadable resources',
      'Practical assignments',
      'Real-world projects',
      '24/7 community support',
      'Certificate of completion',
    ],
  },
  'automation-testing-java': {
    title: 'Automation Testing with Java',
    description: 'Master Selenium WebDriver, TestNG, Maven and become a SDET from zero to hero. Transform your career with our comprehensive automation testing course.',
    level: 'Advanced',
    duration: '4 months',
    lastUpdated: 'May 2025',
    instructor: 'Vikram Singh',
    instructorRole: 'Senior SDET',
    price: '9,999',
    originalPrice: '49,999',
    rating: 5.0,
    image: '/course-automation.jpg',
    modules: [
      { title: 'Java Programming Fundamentals', hours: '10 hours', content: ['Java Basics', 'Data Types', 'Control Structures', 'Methods & Functions'] },
      { title: 'Object-Oriented Programming in Java', hours: '8 hours', content: ['Classes & Objects', 'Inheritance', 'Polymorphism', 'Encapsulation', 'Abstraction'] },
      { title: 'Java Collections Framework', hours: '6 hours', content: ['Lists, Sets, Maps', 'ArrayList & LinkedList', 'HashMap & TreeMap', 'Iterators'] },
      { title: 'Introduction to Selenium WebDriver', hours: '5 hours', content: ['Selenium Architecture', 'WebDriver Setup', 'Locators', 'Basic Operations'] },
      { title: 'Advanced Selenium Techniques', hours: '8 hours', content: ['Waits', 'Actions Class', 'Frames & Windows', 'Alerts & Popups'] },
      { title: 'TestNG Framework', hours: '6 hours', content: ['TestNG Annotations', 'Assertions', 'Test Suites', 'Parallel Execution'] },
      { title: 'Page Object Model Design Pattern', hours: '7 hours', content: ['POM Concept', 'Page Factory', 'Base Class Design', 'Best Practices'] },
      { title: 'Maven and Build Management', hours: '4 hours', content: ['Maven Basics', 'POM.xml', 'Dependencies', 'Build Lifecycle'] },
      { title: 'Data-Driven Testing', hours: '5 hours', content: ['Excel Integration', 'CSV Files', 'TestNG Data Providers', 'Parameterization'] },
      { title: 'API Testing with REST Assured', hours: '8 hours', content: ['REST Assured Setup', 'Request Building', 'Response Validation', 'JSON Path'] },
      { title: 'Jenkins Integration and CI/CD', hours: '5 hours', content: ['Jenkins Setup', 'Pipeline Creation', 'Scheduled Builds', 'Email Notifications'] },
      { title: 'BDD with Cucumber', hours: '8 hours', content: ['Gherkin Syntax', 'Feature Files', 'Step Definitions', 'Cucumber Reports'] },
      { title: 'Final Project: End-to-End Framework', hours: '15 hours', content: ['Framework Architecture', 'Implementation', 'Execution', 'Reporting'] },
    ],
    includes: [
      '13 detailed lessons',
      'Downloadable resources',
      'Practical assignments',
      'Real-world projects',
      '24/7 community support',
      'Certificate of completion',
    ],
  },
  'performance-testing-jmeter': {
    title: 'Performance Testing with JMeter',
    description: 'Learn how to perform load testing, stress testing, and performance optimization using Apache JMeter. Master the art of ensuring your applications can handle high traffic.',
    level: 'Intermediate',
    duration: '2 months',
    lastUpdated: 'April 2025',
    instructor: 'Neha Gupta',
    instructorRole: 'Performance Testing Lead',
    price: '16,999',
    originalPrice: '42,999',
    rating: 5.0,
    image: '/course-automation.jpg',
    modules: [
      { title: 'Performance Testing Fundamentals', hours: '6 hours', content: ['Performance Testing Types', 'Load vs Stress Testing', 'Performance Metrics', 'Bottleneck Analysis'] },
      { title: 'JMeter Installation & Setup', hours: '4 hours', content: ['JMeter Installation', 'Interface Overview', 'Test Plan Creation', 'Elements Overview'] },
      { title: 'Creating Test Plans', hours: '8 hours', content: ['Thread Groups', 'Samplers', 'Listeners', 'Assertions'] },
      { title: 'Advanced JMeter Features', hours: '10 hours', content: ['Parameterization', 'Correlation', 'Timers', 'Logic Controllers'] },
      { title: 'Distributed Testing', hours: '6 hours', content: ['Master-Slave Setup', 'Remote Testing', 'Result Aggregation'] },
      { title: 'Real-World Projects', hours: '12 hours', content: ['E-commerce Load Testing', 'API Performance Testing', 'Database Performance Testing'] },
    ],
    includes: [
      '6 detailed lessons',
      'Downloadable resources',
      'Practical assignments',
      'Real-world projects',
      '24/7 community support',
      'Certificate of completion',
    ],
  },
  'mobile-app-testing': {
    title: 'Mobile App Testing',
    description: 'Comprehensive guide to testing mobile applications on iOS and Android platforms using industry-standard tools. Learn manual and automated mobile testing.',
    level: 'Intermediate',
    duration: '2 months',
    lastUpdated: 'April 2025',
    instructor: 'Amit Kumar',
    instructorRole: 'Mobile Testing Expert',
    price: '12,999',
    originalPrice: '32,999',
    rating: 5.0,
    image: '/course-manual.jpg',
    modules: [
      { title: 'Mobile Testing Fundamentals', hours: '6 hours', content: ['Mobile Testing Types', 'iOS vs Android', 'Mobile App Types', 'Testing Challenges'] },
      { title: 'Manual Mobile Testing', hours: '8 hours', content: ['Installation Testing', 'UI Testing', 'Functional Testing', 'Compatibility Testing'] },
      { title: 'Appium for Automation', hours: '12 hours', content: ['Appium Architecture', 'Setup & Configuration', 'Locators in Mobile', 'Test Scripting'] },
      { title: 'Device Cloud Testing', hours: '6 hours', content: ['BrowserStack', 'AWS Device Farm', 'Sauce Labs', 'Cloud Testing Best Practices'] },
      { title: 'Real-World Projects', hours: '10 hours', content: ['E-commerce App Testing', 'Social Media App Testing', 'Gaming App Testing'] },
    ],
    includes: [
      '5 detailed lessons',
      'Downloadable resources',
      'Practical assignments',
      'Real-world projects',
      '24/7 community support',
      'Certificate of completion',
    ],
  },
  'devops-for-testers': {
    title: 'DevOps for Testers',
    description: 'Learn CI/CD pipelines, Docker, Jenkins, and how to integrate automated tests into the DevOps workflow. Become a DevOps-ready testing professional.',
    level: 'Advanced',
    duration: '3 months',
    lastUpdated: 'March 2025',
    instructor: 'Rajesh Verma',
    instructorRole: 'DevOps Engineer',
    price: '21,999',
    originalPrice: '54,999',
    rating: 5.0,
    image: '/course-api.jpg',
    modules: [
      { title: 'DevOps Fundamentals', hours: '8 hours', content: ['DevOps Culture', 'CI/CD Concepts', 'DevOps Tools', 'DevOps Lifecycle'] },
      { title: 'Version Control with Git', hours: '6 hours', content: ['Git Basics', 'Branching & Merging', 'GitHub/GitLab', 'Pull Requests'] },
      { title: 'Docker for Testers', hours: '10 hours', content: ['Docker Basics', 'Containers & Images', 'Docker Compose', 'Test Environment Setup'] },
      { title: 'Jenkins for CI/CD', hours: '12 hours', content: ['Jenkins Setup', 'Pipeline Creation', 'Plugin Management', 'Blue Ocean'] },
      { title: 'Test Integration in CI/CD', hours: '10 hours', content: ['Automated Test Triggers', 'Test Reports', 'Quality Gates', 'Failure Analysis'] },
      { title: 'Real-World Projects', hours: '15 hours', content: ['Complete CI/CD Pipeline', 'Containerized Testing', 'Cloud Deployment Testing'] },
    ],
    includes: [
      '6 detailed lessons',
      'Downloadable resources',
      'Practical assignments',
      'Real-world projects',
      '24/7 community support',
      'Certificate of completion',
    ],
  },
};

export default function CourseDetailPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courseId ? coursesData[courseId] : null;

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#0a1628] mb-4">Course Not Found</h1>
          <p className="text-gray-600 mb-6">The course you're looking for doesn't exist.</p>
          <Button asChild>
            <Link to="/courses">Browse All Courses</Link>
          </Button>
        </div>
      </div>
    );
  }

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
              to="/courses"
              className="flex items-center gap-2 text-gray-300 hover:text-yellow-400 transition-colors"
            >
              <span className="text-sm font-medium">Back to Courses</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-[#0a1628] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-3xl md:text-4xl font-bold text-white">{course.title}</h1>
              <p className="text-gray-300 text-lg">{course.description}</p>
              
              <div className="flex flex-wrap gap-3">
                <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-medium">
                  Level: {course.level}
                </span>
                <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {course.duration}
                </span>
                <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Last Updated: {course.lastUpdated}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-[#0a1628] font-bold text-lg">
                  {course.instructor.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-medium">{course.instructor}</p>
                  <p className="text-gray-400 text-sm">{course.instructorRole}</p>
                </div>
              </div>
            </div>

            {/* Right - Pricing Card */}
            <div className="bg-white rounded-2xl p-6 shadow-xl">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-48 object-cover rounded-xl mb-6"
              />
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-3xl font-bold text-[#0a1628]">₹{course.price}</span>
                <span className="text-lg text-gray-400 line-through">₹{course.originalPrice}</span>
              </div>
              <Button className="w-full bg-yellow-400 hover:bg-yellow-300 text-[#0a1628] font-bold py-3 mb-4">
                Enroll Now
              </Button>
              <p className="text-center text-gray-500 text-sm mb-4">30-Day Money-Back Guarantee</p>
              <div className="space-y-2">
                {course.includes.slice(0, 4).map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left - Modules */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-[#0a1628] mb-6">Course Content</h2>
            <Accordion type="single" collapsible className="space-y-3">
              {course.modules.map((module, index) => (
                <AccordionItem
                  key={index}
                  value={`module-${index}`}
                  className="border border-gray-200 rounded-lg overflow-hidden"
                >
                  <AccordionTrigger className="px-4 py-4 hover:bg-gray-50 text-left">
                    <div className="flex items-center justify-between w-full pr-4">
                      <span className="font-medium text-[#0a1628]">{module.title}</span>
                      <span className="text-sm text-gray-500">{module.hours}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-4">
                    {module.content && (
                      <ul className="space-y-2">
                        {module.content.map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-gray-600">
                            <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Right - Includes */}
          <div>
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              <h3 className="font-bold text-[#0a1628] mb-4">This course includes:</h3>
              <div className="space-y-3">
                {course.includes.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <Button className="w-full bg-[#0a1628] hover:bg-yellow-400 hover:text-[#0a1628] text-white font-bold py-3 mt-6">
                Enroll Now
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
