import React, { useState } from 'react';
import { shortenUrl } from '../services/api';
import Loader from './Loader';

export default function UrlInput({ onShortenStart, onShortenSuccess, onShortenError }) {
  const [longUrl, setLongUrl] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const trimmedUrl = longUrl.trim();

    if (!trimmedUrl) {
      setError('Please enter a URL to minify.');
      return;
    }

    // Client-side quick protocol checking
    try {
      const parsedUrl = new URL(trimmedUrl);
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        setError('Only HTTP and HTTPS links are supported.');
        return;
      }
    } catch (_) {
      setError('Please enter a valid URL including http:// or https://');
      return;
    }

    setIsLoading(true);
    onShortenStart();

    try {
      const result = await shortenUrl(trimmedUrl);
      onShortenSuccess(result);
    } catch (err) {
      const msg = err.message || 'An error occurred while shorting your URL.';
      setError(msg);
      onShortenError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-6">
      <div className="relative group bg-white border border-sky-100/80 p-8 sm:p-10 rounded-3xl shadow-xl shadow-sky-100/40 transition-all duration-300">
        
        {/* Subtle decorative teal/sky glow background */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-200/10 to-cyan-200/10 rounded-3xl blur opacity-30 group-hover:opacity-60 transition duration-300 -z-10"></div>
        
        <h2 className="text-xl sm:text-2xl font-bold text-slate-700 tracking-tight mb-2 text-left">
          Minify a Long URL
        </h2>
        <p className="text-sm text-slate-500 mb-6 text-left">
          Enter an HTTP or HTTPS link below to convert it into a short, manageable base-62 link.
        </p>

        <form onSubmit={handleSubmit} className="w-full">
          <div className="flex flex-col sm:flex-row items-stretch space-y-3 sm:space-y-0 sm:space-x-3 w-full">
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="https://example.com/very-long-original-url"
                value={longUrl}
                onChange={(e) => {
                  setLongUrl(e.target.value);
                  if (error) setError('');
                }}
                disabled={isLoading}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 text-slate-700 rounded-2xl placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-100 transition-all duration-300 disabled:opacity-60 text-base"
              />
            </div>
            
            <button
              type="submit"
              disabled={isLoading}
              className="px-8 py-4 bg-teal-500 hover:bg-cyan-500 text-white font-semibold rounded-2xl shadow-lg shadow-teal-500/10 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-75 focus:outline-none focus:ring-2 focus:ring-teal-350 active:scale-98 min-w-[130px]"
            >
              {isLoading ? (
                <Loader size="small" />
              ) : (
                <>
                  <span>Minify</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </>
              )}
            </button>
          </div>

          {/* Smooth error slide-in animation */}
          <div className={`overflow-hidden transition-all duration-300 ${error ? 'max-h-12 mt-3' : 'max-h-0'}`}>
            <div className="flex items-center space-x-2 text-rose-500 text-sm font-medium px-1">
              <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span>{error}</span>
            </div>
          </div>
        </form>

      </div>
    </div>
  );
}
