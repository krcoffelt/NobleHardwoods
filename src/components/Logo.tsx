import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-3" aria-label="Noble Hardwoods home">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream-100 sm:size-12">
        <Image
          src="/images/brand/noble-tiger.svg"
          alt=""
          width={864}
          height={864}
          priority
          className="size-9 sm:size-10"
        />
      </span>
      <Image
        src="/images/brand/noble-wordmark.png"
        alt="Noble Hardwoods"
        width={190}
        height={84}
        sizes="(min-width: 640px) 112px, 92px"
        priority
        className="h-auto w-[5.75rem] sm:w-28"
      />
    </Link>
  );
}
