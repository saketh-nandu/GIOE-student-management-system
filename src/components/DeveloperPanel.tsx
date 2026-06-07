import { useState, useEffect } from 'react';
import { Code, Users, ArrowLeft } from 'lucide-react';

interface DeveloperPanelProps {
  onBack: () => void;
}

export default function DeveloperPanel({ onBack }: DeveloperPanelProps) {
  const [showMeme, setShowMeme] = useState(true);

  const handleVideoEnd = () => {
    setShowMeme(false);
  };

  if (showMeme) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-12 max-w-4xl text-center">
          <div className="mb-6">
            <video 
              autoPlay
              muted={false}
              onEnded={handleVideoEnd}
              className="rounded-xl w-full max-w-2xl mx-auto shadow-2xl"
              style={{ maxHeight: '500px' }}
            >
              <source src="/sike.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            SIKE!
          </h1>
          <p className="text-3xl text-gray-600 font-semibold">
            That's the wrong number!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <nav className="bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Code size={32} className="text-purple-400" />
            <div>
              <h1 className="text-white font-bold text-lg">Developer Panel</h1>
              <p className="text-purple-300 text-xs">SYE Team</p>
            </div>
          </div>
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all"
          >
            <ArrowLeft size={18} />
            Back to Login
          </button>
        </div>
      </nav>

      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <img 
                src="/team-sye.jpeg" 
                alt="Team SYE" 
                className="w-full max-w-2xl h-auto object-cover rounded-2xl shadow-2xl border-4 border-purple-500/50"
                onError={(e) => {
                  // Fallback to icon if image not found
                  e.currentTarget.style.display = 'none';
                  const fallback = e.currentTarget.nextElementSibling;
                  if (fallback) fallback.classList.remove('hidden');
                }}
              />
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-8 rounded-full hidden">
                <Users size={80} className="text-white" />
              </div>
            </div>
            <h1 className="text-6xl font-bold text-white mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Meet the Developers
            </h1>
            <p className="text-2xl text-purple-300 mb-2">
              Team SYE
            </p>
            <p className="text-lg text-purple-400">
              The minds behind GIOES Feedback System
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Developer 1 */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:bg-white/20">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
                S
              </div>
              <h3 className="text-2xl font-bold text-white text-center mb-2">
                SAKETH NANDU
              </h3>
              <div className="bg-purple-500/30 text-purple-200 px-4 py-2 rounded-full text-sm font-semibold text-center mb-4">
                Developer
              </div>
              <p className="text-purple-300 text-center text-sm">
                Full Stack Developer
              </p>
            </div>

            {/* Developer 2 */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:bg-white/20">
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
                Y
              </div>
              <h3 className="text-2xl font-bold text-white text-center mb-2">
                YEKESHWAR NAIK
              </h3>
              <div className="bg-purple-500/30 text-purple-200 px-4 py-2 rounded-full text-sm font-semibold text-center mb-4">
                Developer
              </div>
              <p className="text-purple-300 text-center text-sm">
                Full Stack Developer
              </p>
            </div>

            {/* Developer 3 */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:bg-white/20">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
                E
              </div>
              <h3 className="text-2xl font-bold text-white text-center mb-2">
                EKNADH ADITHYA
              </h3>
              <div className="bg-purple-500/30 text-purple-200 px-4 py-2 rounded-full text-sm font-semibold text-center mb-4">
                Developer
              </div>
              <p className="text-purple-300 text-center text-sm">
                Full Stack Developer
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 inline-block">
              <p className="text-purple-300 text-sm mb-2">
                Built with ❤️ using React, TypeScript, Firebase & Tailwind CSS
              </p>
              <p className="text-purple-400 text-xs">
                © 2025 Team SYE - GIOES Feedback Management System
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
