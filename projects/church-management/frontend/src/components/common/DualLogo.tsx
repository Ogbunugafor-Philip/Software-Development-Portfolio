import Image from "next/image";

import { ChurchLogo } from "./ChurchLogo";

export interface DualLogoProps {
  className?: string;
  logoSize?: number;
  priority?: boolean;
  title?: string;
}

export function DualLogo({
  className,
  logoSize = 64,
  priority = false,
  title = "Church Administration & Operations Management System",
}: DualLogoProps) {
  return (
    <div
      className={[
        "grid grid-cols-[auto_1fr_auto] items-center gap-3 sm:gap-6",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={title}
    >
      <Image
        src="/logo/military-logo.png"
        alt="Military logo"
        width={logoSize}
        height={logoSize}
        priority={priority}
      />

      <span className="text-center font-heading text-sm font-bold leading-tight text-primary sm:text-xl">
        {title}
      </span>

      <ChurchLogo size={logoSize} priority={priority} />
    </div>
  );
}
