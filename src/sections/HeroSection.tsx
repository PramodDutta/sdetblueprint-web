import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  'LIVE Classes',
  'Real Projects',
  'Job Ready Skills',
  'Expert Mentors',
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#0a1628] pt-20 md:pt-24 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Learn the Art of{' '}
                <span className="text-yellow-400">Software Testing</span> &
                Upskill Yourself.
              </h1>
              <p className="text-lg md:text-xl text-gray-300 max-w-xl">
                Join our LIVE classes to become job-ready with in-demand{' '}
                <span className="text-white font-semibold">Manual</span> and{' '}
                <span className="text-white font-semibold">Automation testing skills</span>.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-yellow-400 hover:bg-yellow-300 text-[#0a1628] font-bold px-8 py-6 text-lg rounded-xl transition-all hover:scale-105"
                asChild
              >
                <Link to="/courses">Explore Courses</Link>
              </Button>
            </div>

            {/* Feature Badges */}
            <div className="flex flex-wrap gap-4 md:gap-6">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 text-gray-300"
                >
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-yellow-400/20">
                    <Check className="w-3 h-3 text-yellow-400" />
                  </div>
                  <span className="text-sm md:text-base font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {/* Yellow accent border */}
              <div className="absolute -inset-3 bg-yellow-400 rounded-2xl -z-10 transform rotate-3 opacity-80" />
              
              <img
                src="/hero-code.jpg"
                alt="Software Testing Workspace"
                className="w-full h-auto rounded-2xl border-4 border-white/10"
              />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/60 via-transparent to-transparent" />
            </div>

            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-xl hidden md:block">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-yellow-400/20">
                  <span className="text-2xl font-bold text-yellow-600">500+</span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Students</p>
                  <p className="font-semibold text-gray-800">Trained</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
