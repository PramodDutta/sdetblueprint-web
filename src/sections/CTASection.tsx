import { ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CTASection() {
  return (
    <section className="py-16 md:py-24 bg-[#0a1628]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-r from-[#0f1f35] to-[#1a2d4a] rounded-3xl p-8 md:p-12 lg:p-16 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '32px 32px'
            }} />
          </div>

          {/* Gradient Orbs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl" />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left space-y-4 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Ready to Become Job-Ready QA?
              </h2>
              <p className="text-lg text-gray-300">
                Join our LIVE classes today and transform your career with in-demand testing skills. Get access to project-based training and direct mentorship.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-yellow-400 hover:bg-yellow-300 text-[#0a1628] font-bold px-8 py-6 text-lg rounded-xl transition-all hover:scale-105"
              >
                Enroll Today
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-6 text-lg rounded-xl transition-all"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                View Courses
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
