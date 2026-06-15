"use client";

import { useRef, useState, useCallback, useEffect } from "react";

export function Carousel({ children }: { children: React.ReactNode }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const updateProgress = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    if (scrollWidth <= clientWidth) {
      setProgress(100);
      return;
    }
    const currentProgress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
    setProgress(currentProgress);
  }, []);

  useEffect(() => {
    updateProgress();
    window.addEventListener("resize", updateProgress);
    return () => window.removeEventListener("resize", updateProgress);
  }, [updateProgress]);

  return (
    <div className="w-full" role="region" aria-roledescription="carousel" aria-label="Customer reviews">
      <div 
        ref={scrollRef}
        onScroll={updateProgress}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-8 px-4 md:px-0"
      >
        {children}
      </div>
      
      {/* Progress Track */}
      <div className="max-w-md mx-auto h-[2px] bg-black/10 rounded-full mt-4 overflow-hidden" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
        <div 
          className="h-full bg-[#C08A5B] transition-all duration-150 ease-out"
          style={{ width: `${Math.max(10, progress)}%` }}
        />
      </div>
    </div>
  );
}
