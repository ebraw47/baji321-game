import Image from "next/image";

type DesktopScreenshotProps = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  priority?: boolean;
};

export default function DesktopScreenshot({
  src,
  alt,
  title,
  width,
  height,
  priority = false,
}: DesktopScreenshotProps) {
  return (
    <figure className="mx-auto w-full max-w-md sm:max-w-xl md:max-w-2xl px-1">
      <div className="rounded-[1rem] sm:rounded-[1.4rem] border-[6px] sm:border-[10px] border-[#1a433d] bg-[#163832] p-1.5 sm:p-2 shadow-[0_18px_40px_rgba(0,0,0,0.45)] ring-1 ring-[#ffd84a]/30">
        <div className="relative mx-auto aspect-video max-h-[220px] sm:max-h-[300px] md:max-h-[390px] overflow-hidden rounded-md sm:rounded-lg bg-black">
          <Image
            src={src}
            alt={alt}
            title={title}
            width={width}
            height={height}
            className="h-full w-full object-contain"
            priority={priority}
            quality={80}
            sizes="(max-width: 640px) 92vw, (max-width: 768px) 85vw, 672px"
          />
        </div>
      </div>
      <div aria-hidden="true" className="mx-auto h-8 w-16 sm:h-12 sm:w-24 bg-[#1a433d]" />
      <div
        aria-hidden="true"
        className="mx-auto h-2 w-36 sm:h-3 sm:w-52 rounded-full bg-[#2f7469] shadow-lg"
      />
      <figcaption className="sr-only">{title}</figcaption>
    </figure>
  );
}
