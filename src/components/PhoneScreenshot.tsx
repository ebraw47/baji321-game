import Image from "next/image";

type PhoneScreenshotProps = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  showCaption?: boolean;
};

export default function PhoneScreenshot({
  src,
  alt,
  title,
  width,
  height,
  priority = false,
  className = "",
  showCaption = false,
}: PhoneScreenshotProps) {
  return (
    <figure
      className={`mx-auto w-full max-w-[200px] sm:max-w-[240px] md:max-w-[280px] ${className}`}
    >
      <div className="relative rounded-[1.75rem] sm:rounded-[2.25rem] md:rounded-[2.75rem] border-[5px] sm:border-[6px] md:border-[7px] border-[#1a433d] bg-[#163832] p-[4px] sm:p-[5px] md:p-[6px] shadow-[0_18px_40px_rgba(0,0,0,0.45)] ring-1 ring-[#ffd84a]/30">
        <span
          aria-hidden="true"
          className="absolute -left-[7px] sm:-left-[9px] top-20 sm:top-24 h-10 sm:h-12 w-[4px] rounded-l bg-[#2f7469]"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[7px] sm:-right-[9px] top-28 sm:top-32 h-14 sm:h-16 w-[4px] rounded-r bg-[#2f7469]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[4px] z-10 h-4 sm:h-5 w-16 sm:w-20 -translate-x-1/2 rounded-b-xl bg-[#163832]"
        >
          <span className="absolute left-1/2 top-1.5 h-1 w-7 sm:w-8 -translate-x-1/2 rounded-full bg-[#2f7469]" />
          <span className="absolute right-2.5 top-1 h-1.5 w-1.5 rounded-full bg-[#1D3144]" />
        </div>
        <div className="overflow-hidden rounded-[1.35rem] sm:rounded-[1.75rem] md:rounded-[2.15rem] bg-black">
          <Image
            src={src}
            alt={alt}
            title={title}
            width={width}
            height={height}
            className="h-auto w-full"
            priority={priority}
            quality={80}
            sizes="(max-width: 640px) 200px, (max-width: 768px) 240px, 280px"
          />
        </div>
        <span
          aria-hidden="true"
          className="absolute bottom-1.5 left-1/2 h-0.5 w-14 sm:w-16 -translate-x-1/2 rounded-full bg-white/40"
        />
      </div>
      {showCaption ? (
        <figcaption className="mt-3 text-center text-sm font-semibold text-gray-200 sm:mt-4 sm:text-base">
          {title}
        </figcaption>
      ) : (
        <figcaption className="sr-only">{title}</figcaption>
      )}
    </figure>
  );
}
