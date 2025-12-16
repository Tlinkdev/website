import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { navigationConfig, NavItem } from "@/config/navigation";
import { cn } from "@/lib/utils";

const DropdownItem = ({ item, level = 0 }: { item: NavItem; level?: number }) => {
  const hasChildren = item.children && item.children.length > 0;

  if (!hasChildren) {
    return (
      <Link to={item.href} className="dropdown-item">
        {item.label}
      </Link>
    );
  }

  return (
    <div className="dropdown-item-with-submenu relative group/sub">
      <Link
        to={item.href}
        className="dropdown-item flex items-center justify-between"
      >
        {item.label}
        <ChevronRight className="h-4 w-4 ml-2 opacity-50" />
      </Link>
      <div className="submenu py-2">
        {item.children.map((child) => (
          <DropdownItem key={child.href} item={child} level={level + 1} />
        ))}
      </div>
    </div>
  );
};

const NavItemComponent = ({ item }: { item: NavItem }) => {
  const hasChildren = item.children && item.children.length > 0;

  if (!hasChildren) {
    return (
      <Link to={item.href} className="nav-link">
        {item.label}
      </Link>
    );
  }

  return (
    <div className="nav-item relative group">
      <Link to={item.href} className="nav-link flex items-center gap-1">
        {item.label}
        <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
      </Link>
      <div className="dropdown-menu py-2">
        {item.children.map((child) => (
          <DropdownItem key={child.href} item={child} />
        ))}
      </div>
    </div>
  );
};

const MobileNavItem = ({
  item,
  level = 0,
  onClose,
}: {
  item: NavItem;
  level?: number;
  onClose: () => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  return (
    <div className={cn("border-b border-border/50", level > 0 && "border-0")}>
      <div className="flex items-center justify-between">
        <Link
          to={item.href}
          className={cn(
            "flex-1 py-3 text-foreground transition-colors hover:text-primary",
            level === 0 && "font-medium",
            level > 0 && "text-sm text-muted-foreground pl-4"
          )}
          onClick={onClose}
        >
          {item.label}
        </Link>
        {hasChildren && (
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-3 text-muted-foreground hover:text-primary transition-colors"
          >
            <ChevronDown
              className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")}
            />
          </button>
        )}
      </div>
      {hasChildren && isOpen && (
        <div className="pb-2">
          {item.children!.map((child) => (
            <MobileNavItem
              key={child.href}
              item={child}
              level={level + 1}
              onClose={onClose}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-nav">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-lg">T</span>
            </div>
            <span className="text-nav-foreground font-display font-semibold text-xl">
              T-Link
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigationConfig.map((item) => (
              <NavItemComponent key={item.href} item={item} />
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-nav-foreground hover:text-nav-hover transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 right-0 bg-background border-b border-border shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="container mx-auto px-4 py-4">
            {navigationConfig.map((item) => (
              <MobileNavItem
                key={item.href}
                item={item}
                onClose={() => setMobileMenuOpen(false)}
              />
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
