import { ArrowLeft, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PolicyLayoutProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export default function PolicyLayout({ title, lastUpdated, children }: PolicyLayoutProps) {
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
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4 mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-[#0a1628]">{title}</h1>
            <p className="text-gray-500">Last Updated: {lastUpdated}</p>
          </div>
          <div className="prose prose-lg max-w-none text-gray-700 policy-content">
            {children}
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
