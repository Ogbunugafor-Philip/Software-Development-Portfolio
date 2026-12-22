import { Church } from "lucide-react";

export interface SystemLogoProps {
  className?: string;
  iconClassName?: string;
  showTitle?: boolean;
}

export function SystemLogo({
  className,
  iconClassName,
  showTitle = true,
}: SystemLogoProps) {
  return (
    <div className={className}>
      <Church
        className={iconClassName ?? "h-8 w-8 text-accent"}
        aria-hidden="true"
        strokeWidth={1.75}
      />
      {showTitle ? (
        <span className="font-heading text-sm font-semibold leading-tight text-foreground sm:text-base">
          Church Administration &amp; Operations Management System
        </span>
      ) : (
        <span className="sr-only">
          Church Administration &amp; Operations Management System
        </span>
      )}
    </div>
  );
}
