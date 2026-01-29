import { Video, FolderGit2, Rocket } from 'lucide-react';

const features = [
  {
    icon: Video,
    title: 'LIVE Classes',
    description:
      'We conduct LIVE classes to help you become job ready with direct interaction and guidance.',
  },
  {
    icon: FolderGit2,
    title: 'Project-Based Training',
    description:
      'Project-based training helps you learn fast and solve every doubt with hands-on experience.',
  },
  {
    icon: Rocket,
    title: 'LIVE Projects',
    description:
      'We work with LIVE projects that are active in the current market to give you real experience.',
  },
];

export default function WhyLearnSection() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a1628]">
            Why Learn with <span className="text-yellow-500">SDETBlueprint</span>?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Want to learn with LIVE classes, project-based training with real LIVE projects? We've got you covered!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-center group"
            >
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-full bg-yellow-400/20 group-hover:bg-yellow-400 transition-colors">
                <feature.icon className="w-8 h-8 text-yellow-600 group-hover:text-[#0a1628] transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-[#0a1628] mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
