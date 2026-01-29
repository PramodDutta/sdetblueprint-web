import { Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Code2 } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What courses do you offer?',
    answer: 'We offer comprehensive courses in Manual Testing, API Testing with Postman, and Automation Testing with Java/Selenium. Our courses are designed for beginners to advanced learners, with project-based training and real-world examples.',
  },
  {
    question: 'Are the courses suitable for beginners?',
    answer: 'Yes! Our courses are designed to accommodate learners at all levels. We start with the fundamentals and gradually progress to advanced topics. Our Manual Testing Masterclass is perfect for complete beginners, while our Automation Testing course helps experienced testers transition into automation.',
  },
  {
    question: 'How long do I have access to the course materials?',
    answer: 'You get lifetime access to all course materials! This includes video lessons, downloadable resources, project files, and any future updates to the course content. You can learn at your own pace and revisit the materials whenever you need.',
  },
  {
    question: 'Do you provide job assistance?',
    answer: 'Yes, we provide comprehensive job assistance including resume building, interview preparation, mock interviews, and guidance on job search strategies. We also share job opportunities from our hiring partners with our students.',
  },
  {
    question: 'Are there any prerequisites for the courses?',
    answer: 'For Manual Testing: No prerequisites - just enthusiasm to learn! For API Testing: Basic understanding of software testing concepts is helpful. For Automation Testing: Basic programming knowledge is recommended, but we cover Java fundamentals as part of the course.',
  },
  {
    question: 'Can I get a refund if I\'m not satisfied with the course?',
    answer: 'Yes, we offer a 7-day money-back guarantee for our self-paced courses. If you\'re not satisfied, you can request a full refund within 7 days of purchase, provided you\'ve completed no more than 20% of the course content.',
  },
  {
    question: 'Do you provide certificates upon course completion?',
    answer: 'Yes, you will receive a certificate of completion for each course you finish. Our certificates are recognized by many companies in the industry and can be added to your LinkedIn profile and resume.',
  },
  {
    question: 'How are the live classes conducted?',
    answer: 'Live classes are conducted via Zoom or Google Meet. Classes are interactive, allowing you to ask questions and get immediate answers. All live sessions are recorded and made available for future reference.',
  },
  {
    question: 'What kind of projects will I work on during the course?',
    answer: 'You will work on real-world projects that simulate actual industry scenarios. This includes testing e-commerce applications, banking systems, API endpoints, and building automation frameworks. These projects help you build a strong portfolio.',
  },
  {
    question: 'Is there any support after course completion?',
    answer: 'Absolutely! We provide lifetime support to our students. You can reach out to us with questions even after completing the course. We also have an active community where you can connect with fellow learners and industry professionals.',
  },
];

export default function FAQ() {
  return (
    <div className="min-h-screen bg-white">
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

      {/* Content */}
      <main className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-[#0a1628]">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Find answers to common questions about our courses, teaching methodology, and support services.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-gray-200 rounded-lg px-6 data-[state=open]:border-yellow-400"
              >
                <AccordionTrigger className="text-left font-semibold text-[#0a1628] hover:text-yellow-600 py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Contact Card */}
          <div className="mt-12 bg-gray-50 rounded-xl p-6 md:p-8">
            <h2 className="text-xl font-bold text-[#0a1628] mb-4">Still Have Questions?</h2>
            <p className="text-gray-600 mb-6">
              Our team is here to help! Reach out to us and we'll get back to you as soon as possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+919999999999"
                className="flex items-center gap-2 text-yellow-600 hover:text-yellow-700"
              >
                <Phone className="w-5 h-5" />
                <span>+91 99999 99999</span>
              </a>
              <a
                href="mailto:support@sdetblueprint.com"
                className="flex items-center gap-2 text-yellow-600 hover:text-yellow-700"
              >
                <Mail className="w-5 h-5" />
                <span>support@sdetblueprint.com</span>
              </a>
            </div>
          </div>
        </div>
      </main>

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
