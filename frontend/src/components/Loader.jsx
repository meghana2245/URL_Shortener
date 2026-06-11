import React from 'react';

export default function Loader({ size = 'medium', className = '' }) {
  const sizeClasses = {
    small: 'w-5 h-5',
    medium: 'w-10 h-10',
    large: 'w-16 h-16',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className={`relative ${sizeClasses[size]} animate-spin`}>
        {/* Outer glowing gradient ring */}
        <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-transparent border-t-indigo-500 border-r-violet-500"></div>
        {/* Inner sub-ring for added depth */}
        <div className="absolute inset-1.5 rounded-full border-b-2 border-l-2 border-transparent border-b-indigo-500/20 border-l-violet-500/20"></div>
      </div>
    </div>
  );
}
