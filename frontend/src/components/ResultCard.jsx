import React, { useState } from 'react';

export default function ResultCard({ result }) {
  const [copied, setCopied] = useState(false);

  if (!result) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard', err);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-4 animate-fade-in-up">
      <div className="relative bg-white border border-sky-100/80 p-6 sm:p-8 rounded-3xl shadow-xl shadow-sky-100/40 overflow-hidden">
        
        {/* Subtle decorative cyan/sky glow background */}
        <div className="absolute -right-16 -bottom-16 w-36 h-36 bg-cyan-200/20 rounded-full blur-2xl -z-10"></div>
        <div className="absolute -left-16 -top-16 w-36 h-36 bg-sky-200/20 rounded-full blur-2xl -z-10"></div>

        <div className="flex flex-col space-y-6">
          
          {/* Header section of result */}
          <div className="flex items-center space-x-3 text-teal-600 font-semibold text-sm">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500"></span>
            </span>
            <span className="uppercase tracking-widest text-[11px]">URL Successfully Minified</span>
          </div>

          {/* Original URL Display with truncation */}
          <div className="flex flex-col space-y-1.5 text-left">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Original Link</span>
            <span className="text-sm font-medium text-slate-700 truncate max-w-full block">
              {result.originalUrl}
            </span>
          </div>

          {/* Short URL Box */}
          <div className="flex flex-col space-y-2 text-left">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Minified Link</span>
            <div className="flex items-center justify-between p-3.5 sm:p-4 bg-sky-50/30 border border-sky-100/50 rounded-2xl w-full select-all">
              <a 
                href={result.shortUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-base sm:text-lg font-bold text-teal-600 hover:text-teal-700 transition-colors duration-150 truncate max-w-[70%]"
              >
                {result.shortUrl}
              </a>

              <button
                onClick={handleCopy}
                className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all duration-300 flex items-center space-x-1.5 ${
                  copied 
                    ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20 border border-sky-500/40' 
                    : 'bg-teal-50 text-teal-600 hover:bg-teal-100 border border-teal-200/60 shadow-none'
                }`}
              >
                {copied ? (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.057 1.123-.08M15.75 18H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08M15.75 18.75v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5A3.375 3.375 0 006.375 7.5H5.25m11.9-3.664A2.251 2.251 0 0015 2.25h-1.5a2.251 2.251 0 00-2.15 1.586m5.8 0c.065.21.1.433.1.664v.75h-6V4.5c0-.231.035-.454.1-.664M6.75 7.5H4.875c-.621 0-1.125.504-1.125 1.125v12c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V16.5a9 9 0 00-9-9z" />
                    </svg>
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
