import { Clock, ArrowRight } from 'lucide-react';

const learningTracks = [
  {
    title: 'Automation Engineer/SDET Track',
    description:
      'Become an Automation Engineer/SDET even as a Manual Tester with Real World Projects in',
    duration: '4-5 months',
    highlight: 'from Zero to Super Hero Automation Tester.',
  },
  {
    title: 'Job Ready Software Tester Track',
    description:
      'Become a Job Ready Software Tester with JIRA, Scrum, Agile & Real Live Projects, API Testing Manually in',
    duration: '2.5 months',
    highlight: '(with SQL Masterclass, Mobile Testing).',
  },
  {
    title: 'API Automation Expert Track',
    description:
      'Become an Expert in API Automation using Postman, REST Assured (+ Custom Framework, Maven, TestNG, BDD, Jenkins) in',
    duration: '2-3 months',
    highlight: '(Java, JS).',
  },
];

export default function InstructorSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-yellow-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Instructor Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {/* Navy accent border */}
              <div className="absolute -inset-3 bg-[#0a1628] rounded-2xl -z-10 transform -rotate-2" />
              
              <img
                src="/instructor.jpg"
                alt="CEO & Founder"
                className="w-full h-auto rounded-2xl border-4 border-white"
              />
              
              {/* Badge */}
              <div className="absolute bottom-6 left-6 bg-[#0a1628] text-white px-4 py-2 rounded-full text-sm font-semibold">
                CEO & Founder
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-[#0a1628]">
                Meet your Instructor <span className="text-4xl">👋</span>
              </h2>
              <p className="text-lg text-[#0a1628]/80">
                I teach Manual Testing, API Testing (Manual & Automation), Automation Testing (with Java).
              </p>
            </div>

            {/* Learning Tracks */}
            <div className="space-y-4">
              {learningTracks.map((track, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-5 shadow-lg hover:shadow-xl transition-shadow cursor-pointer group"
                >
                  <h3 className="text-lg font-bold text-[#0a1628] mb-2 group-hover:text-yellow-600 transition-colors">
                    {track.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    {track.description}{' '}
                    <span className="font-bold text-[#0a1628]">{track.duration}</span>{' '}
                    - {track.highlight}
                  </p>
                  <div className="flex items-center gap-2 text-yellow-600 text-sm font-medium">
                    <Clock className="w-4 h-4" />
                    <span>{track.duration}</span>
                    <ArrowRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
