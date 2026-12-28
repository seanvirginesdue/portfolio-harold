import Image from "next/image";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface PortraitProps {
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** Shows the profile photo, or an illustrated placeholder until one is added. */
export function Portrait({ sizes, priority, className }: PortraitProps) {
  const { src, alt } = profile.image;

  return (
    <div className={cn("relative overflow-hidden bg-[#c9d6ea]", className)}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} preload={priority} className="object-cover" />
      ) : (
        <PlaceholderPortrait />
      )}
    </div>
  );
}

function PlaceholderPortrait() {
  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label={`Placeholder portrait of ${profile.name}`}
      className="absolute inset-0 size-full"
    >
      <defs>
        <linearGradient id="portrait-sky" x1="0" y1="0" x2="0.4" y2="1">
          <stop stopColor="#e9eff8" />
          <stop offset="1" stopColor="#8fabd6" />
        </linearGradient>
        <linearGradient id="portrait-shirt" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop stopColor="#2f3a52" />
          <stop offset="1" stopColor="#10141f" />
        </linearGradient>
        <linearGradient id="portrait-skin" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#dda985" />
          <stop offset="1" stopColor="#b67d5b" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#portrait-sky)" />
      <circle cx="292" cy="150" r="150" fill="#fff" opacity="0.28" />
      <path d="M28 500c4-92 52-128 122-143h100c70 15 118 51 122 143Z" fill="url(#portrait-shirt)" />
      <path d="M164 292h72v62c0 22-16 38-36 38s-36-16-36-38Z" fill="#a66e4e" />
      <path d="M150 356c10 34 28 52 50 52s40-18 50-52l14 4c-8 44-32 68-64 68s-56-24-64-68Z" fill="#3b4763" />
      <rect x="132" y="138" width="136" height="186" rx="66" fill="url(#portrait-skin)" />
      <path
        d="M122 224c-14-76 18-128 84-128 60 0 86 44 72 126-8-8-12-26-14-46-34 8-78 4-106-14-14 14-24 34-36 62Z"
        fill="#191c25"
      />
    </svg>
  );
}
