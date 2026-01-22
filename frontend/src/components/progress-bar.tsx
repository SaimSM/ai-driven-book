// frontend/src/components/progress-bar.tsx
"use client";

import React, { useEffect, useState } from 'react';

export function ProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPosition = window.scrollY;
      // Ensure totalHeight is not zero to prevent division by zero
      const currentProgress = totalHeight > 0 ? (scrollPosition / totalHeight) * 100 : 0;
      setProgress(currentProgress);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed top-0 left-0 h-1 bg-primary z-50 transition-all duration-300 ease-out"
         style={{ width: `${progress}%` }}
    ></div>
  );
}
