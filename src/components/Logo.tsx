import Image from "next/image";

/** University of Waterloo shield — sits where YC puts its Y. */
export function Logo({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <Image
      src="/uwaterloo-shield.svg"
      alt=""
      width={41}
      height={47}
      unoptimized
      priority
      className={className}
    />
  );
}

/** Official white-on-black University of Waterloo logo, as used on uwaterloo.ca. */
export function WaterlooLockup({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <Image
      src="/uwaterloo-logo.svg"
      alt="University of Waterloo"
      width={198}
      height={47}
      unoptimized
      loading="eager"
      className={className}
    />
  );
}
