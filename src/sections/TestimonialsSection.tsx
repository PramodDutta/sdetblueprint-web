import { Star, Play, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    name: 'Aisha Patel',
    role: 'SDET at Microsoft',
    image: '/testimonial-1.jpg',
    content:
      'SDETBlueprint helped me transition from manual to automation testing. The live projects and instructor support were amazing. I landed a job at Microsoft within 2 months of completing the course!',
    rating: 5,
  },
  {
    name: 'David Kim',
    role: 'QA Engineer at Google',
    image: '/testimonial-2.jpg',
    content:
      "The API automation course was exactly what I needed to advance my career. The instructor's approach to teaching complex concepts in a simple way is outstanding. Highly recommend it!",
    rating: 5,
  },
  {
    name: 'Sarah Johnson',
    role: 'Test Lead at Amazon',
    image: '/testimonial-3.jpg',
    content:
      'I was a complete beginner when I joined SDETBlueprint. The Manual Testing course gave me a solid foundation and the hands-on projects prepared me for real-world scenarios. Now I\'m leading a QA team!',
    rating: 5,
  },
  {
    name: 'Mike Robertson',
    role: 'Automation Engineer at Meta',
    image: '/testimonial-4.jpg',
    content:
      'The Selenium with Java course was comprehensive and practical. I particularly appreciated the emphasis on framework design and best practices. It\'s been instrumental in my career growth.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a1628]">
            What Our Students Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from our successful students who transformed their careers with SDETBlueprint courses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-100 group"
            >
              {/* Video Thumbnail */}
              <div className="relative h-40 overflow-hidden bg-gray-900">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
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
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <p className="text-gray-600 text-sm line-clamp-4">
                  {testimonial.content}
                </p>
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
            View All Success Stories
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
