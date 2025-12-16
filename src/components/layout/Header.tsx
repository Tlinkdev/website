import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronRight, Menu, X, Sparkles } from "lucide-react";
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
      <Link to={item.href} className="nav-link-modern">
        {item.label}
      </Link>
    );
  }

  return (
    <div className="nav-item relative group">
      <Link to={item.href} className="nav-link-modern flex items-center gap-1">
        {item.label}
        <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />
      </Link>
      <div className="dropdown-menu-modern py-2">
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
    <div className={cn("border-b border-border/30", level > 0 && "border-0")}>
      <div className="flex items-center justify-between">
        <Link
          to={item.href}
          className={cn(
            "flex-1 py-3.5 text-foreground transition-colors hover:text-primary",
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
              className={cn("h-4 w-4 transition-transform duration-200", isOpen && "rotate-180")}
            />
          </button>
        )}
      </div>
      {hasChildren && isOpen && (
        <div className="pb-2 animate-fade-in">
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-background/5"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-shadow duration-300">
              <span className="text-primary-foreground font-display font-bold text-xl">T</span>
              <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-accent animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-foreground font-display font-bold text-xl tracking-tight">
                T-Link
              </span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
                Télécom Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigationConfig.map((item) => (
              <NavItemComponent key={item.href} item={item} />
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/contact"
              className="group relative inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-medium text-sm overflow-hidden transition-all hover:shadow-lg hover:shadow-primary/30"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Devis gratuit
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] group-hover:animate-shimmer" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={cn(
              "lg:hidden p-2.5 rounded-xl transition-all duration-200",
              mobileMenuOpen
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-foreground hover:bg-muted/80"
            )}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "lg:hidden fixed inset-x-0 top-20 bg-background/95 backdrop-blur-xl border-b border-border shadow-2xl transition-all duration-300 ease-out",
          mobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        )}
      >
        <div className="container mx-auto px-4 py-4 max-h-[calc(100vh-5rem)] overflow-y-auto">
          {navigationConfig.map((item) => (
            <MobileNavItem
              key={item.href}
              item={item}
              onClose={() => setMobileMenuOpen(false)}
            />
          ))}
          <div className="mt-6 pt-6 border-t border-border/50">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-xl font-medium w-full"
            >
              <Sparkles className="h-4 w-4" />
              Devis gratuit
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
