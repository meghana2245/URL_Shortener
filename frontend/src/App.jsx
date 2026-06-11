import React, { useState } from 'react';
import UrlInput from './components/UrlInput';
import ResultCard from './components/ResultCard';

export default function App() {
  const [result, setResult] = useState(null);

  const handleShortenStart = () => {
    setResult(null);
  };

  const handleShortenSuccess = (data) => {
    setResult(data);
  };

  const handleShortenError = () => {
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-sky-50 text-slate-700 flex flex-col relative overflow-hidden selection:bg-teal-100 selection:text-teal-900">
      
      {/* Light soft ambient radial backdrops */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-100/30 rounded-full blur-[120px] -z-20 pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-sky-100/25 rounded-full blur-[100px] -z-20 pointer-events-none"></div>

      <main className="flex-grow flex flex-col items-center justify-center pt-20 sm:pt-28 pb-12 sm:pb-20 relative z-10">
        
        {/* Modern high-impact Hero copy */}
        <div className="text-center max-w-2xl px-6 mb-8 sm:mb-12 animate-fade-in-up">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-700 leading-tight">
            Minify Your Links,<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-sky-500">
              Amplify Your Reach
            </span>
          </h1>
          <p className="mt-4 sm:mt-3 text-base sm:text-lg text-slate-500 max-w-xl mx-auto font-medium">
            A minimalist, high-speed, and collision-free link shortener designed for the modern developer workspace.
          </p>
        </div>

        {/* Central UrlInput component */}
        <UrlInput 
          onShortenStart={handleShortenStart}
          onShortenSuccess={handleShortenSuccess}
          onShortenError={handleShortenError}
        />

        {/* Generated output visualizer */}
        {result && <ResultCard result={result} />}

      </main>

      {/* Modular minimalist footer */}
      <footer className="w-full max-w-5xl mx-auto px-6 py-8 border-t border-sky-100/80 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
        <div>
          &copy; {new Date().getFullYear()} Minify.
        </div>
        <div className="flex space-x-4">
          <a href="#" className="hover:text-slate-650 transition-colors duration-150">Privacy Policy</a>
          <a href="#" className="hover:text-slate-650 transition-colors duration-150">Terms of Service</a>
          <a href="#" className="hover:text-slate-650 transition-colors duration-150">API Specs</a>
        </div>
      </footer>
    </div>
  );
}
