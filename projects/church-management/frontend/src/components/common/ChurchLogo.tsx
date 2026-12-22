import Image from "next/image";

export interface ChurchLogoProps {
  className?: string;
  priority?: boolean;
  size?: number;
}

export function ChurchLogo({
  className,
  priority = false,
  size = 64,
}: ChurchLogoProps) {
  return (
    <Image
      src="/logo/church-logo.png"
      alt="Church logo"
      width={size}
      height={size}
      className={className}
      priority={priority}
    />
  );
}
