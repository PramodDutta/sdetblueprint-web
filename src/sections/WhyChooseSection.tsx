import { User, FolderCheck, Monitor, Award, Users, Handshake } from 'lucide-react';

const features = [
  {
    icon: User,
    title: 'Learn from Industry Expert',
    description:
      'Get trained by an instructor with years of experience in software testing and development.',
  },
  {
    icon: FolderCheck,
    title: 'Real-World Projects',
    description:
      'Work on actual projects that are currently active in the industry.',
  },
  {
    icon: Monitor,
    title: 'Live Interactive Classes',
    description:
      'Get your doubts resolved instantly during our live interactive sessions.',
  },
  {
    icon: Award,
    title: 'Job-Ready Training',
    description:
      'Our curriculum is designed to make you job-ready with in-demand skills.',
  },
  {
    icon: Users,
    title: 'Personalized Attention',
    description:
      'Limited batch size to ensure personalized attention to each student.',
  },
  {
    icon: Handshake,
    title: 'Placement Assistance',
    description:
      'Get guidance on resume building, interview preparation, and job search.',
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a1628]">
            Why Choose <span className="text-yellow-500">SDETBlueprint</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We offer a unique learning experience designed to transform beginners into job-ready testing professionals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all hover:-translate-y-1 group"
            >
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#0a1628] group-hover:bg-yellow-400 transition-colors flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-yellow-400 group-hover:text-[#0a1628] transition-colors" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-[#0a1628]">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
