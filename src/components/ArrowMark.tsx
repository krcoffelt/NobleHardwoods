type ArrowMarkProps = {
  className?: string;
};

export function ArrowMark({ className = "" }: ArrowMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex h-3 w-5 shrink-0 items-center ${className}`}
    >
      <span className="h-[1.5px] w-full rounded-full bg-current" />
      <span className="absolute right-0 size-2.5 rotate-45 border-r-[1.5px] border-t-[1.5px] border-current" />
    </span>
  );
}
