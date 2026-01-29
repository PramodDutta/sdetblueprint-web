import { Building2, Briefcase, Code, Laptop } from 'lucide-react';
import { Button } from '@/components/ui/button';

const partners = [
  { name: 'TechCorp', icon: Building2 },
  { name: 'InnovateTech', icon: Code },
  { name: 'DataSystems', icon: Laptop },
  { name: 'CloudFirst', icon: Briefcase },
];

export default function JobReadySection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a1628]">
            Become{' '}
            <span className="bg-yellow-400 px-3 py-1 rounded-lg">Job Ready</span>{' '}
            with Top-Rated Skills
          </h2>

          {/* Partner Logos */}
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 py-8">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center gap-2 text-gray-400 hover:text-[#0a1628] transition-colors cursor-pointer group"
              >
                <partner.icon className="w-8 h-8 group-hover:text-yellow-500 transition-colors" />
                <span className="text-lg font-semibold">{partner.name}</span>
              </div>
            ))}
          </div>

          <Button
            variant="outline"
            className="border-2 border-[#0a1628] text-[#0a1628] hover:bg-[#0a1628] hover:text-white font-semibold px-8 py-6 text-lg rounded-xl transition-all"
            asChild
          >
            <a href="#courses">Explore Our Hiring Partners</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
