"use client";

import { useCallback, useEffect, useId, useState } from "react";
import PhoneScreenshot from "@/components/PhoneScreenshot";

export type LibraryShot = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
};

type ScreenshotLibraryProps = {
  screenshots: readonly LibraryShot[];
  className?: string;
};

export default function ScreenshotLibrary({
  screenshots,
  className = "",
}: ScreenshotLibraryProps) {
  const labelId = useId();
  const [index, setIndex] = useState(0);
  const total = screenshots.length;

  const goPrev = useCallback(() => {
    setIndex((current) => (current - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setIndex((current) => (current + 1) % total);
  }, [total]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  if (total === 0) return null;

  const active = screenshots[index];

  return (
    <div
      className={`flex w-full flex-col items-center ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={labelId}
    >
      <p id={labelId} className="sr-only">
        Baji321 screenshot library
      </p>

      <div className="relative flex w-full max-w-md flex-col items-center">
        <div
          className="flex w-full flex-col items-center"
          aria-live="polite"
          aria-atomic="true"
        >
          <PhoneScreenshot
            key={active.src}
            src={active.src}
            alt={active.alt}
            title={active.title}
            width={active.width}
            height={active.height}
            showCaption
            priority={index === 0}
            className="mx-auto"
          />
          <p className="mt-2 text-center text-xs text-gray-400 sm:text-sm">
            {index + 1} / {total}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous screenshot"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#ffd84a]/45 bg-[#163832]/80 text-[#ffd84a] shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md transition hover:border-[#ffd84a] hover:bg-[#1f4d46] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd84a]"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.25"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next screenshot"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#ffd84a]/45 bg-[#163832]/80 text-[#ffd84a] shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md transition hover:border-[#ffd84a] hover:bg-[#1f4d46] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd84a]"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.25"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        <div
          className="mt-4 flex max-w-full flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Screenshot thumbnails"
        >
          {screenshots.map((shot, shotIndex) => {
            const selected = shotIndex === index;
            return (
              <button
                key={shot.src}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={`Show ${shot.title}`}
                onClick={() => setIndex(shotIndex)}
                className={`h-2.5 rounded-full transition-all ${
                  selected
                    ? "w-7 bg-[#ffd84a]"
                    : "w-2.5 bg-white/25 hover:bg-white/45"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
