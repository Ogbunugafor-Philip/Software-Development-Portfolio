import { Menu, UserRound } from "lucide-react";

import { DualLogo } from "../common/DualLogo";
import { GlobalSearch } from "./GlobalSearch";
import { NotificationDropdown } from "./NotificationDropdown";

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export function Header({ onOpenMobileMenu }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-xl">
      <div className="flex h-20 items-center gap-2 px-3 sm:gap-4 sm:px-6">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="rounded-xl border border-border bg-card p-2.5 text-muted-foreground lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <DualLogo
          className="hidden max-w-lg flex-1 xl:grid"
          logoSize={42}
          priority
        />

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <GlobalSearch />
          <NotificationDropdown />
          <button
            type="button"
            className="flex items-center gap-2 rounded-xl border border-border bg-card p-2 sm:pr-3"
            aria-label="Open user menu"
          >
            <span className="rounded-lg bg-primary p-1.5 text-primary-foreground">
              <UserRound className="h-4 w-4" />
            </span>
            <span className="hidden text-left md:block">
              <span className="block text-xs font-semibold">Parish Admin</span>
              <span className="block text-[10px] text-muted-foreground">
                Administrator
              </span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
