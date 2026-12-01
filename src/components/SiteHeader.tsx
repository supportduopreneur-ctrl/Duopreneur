"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { homeServices } from "@/data/services";
import { BrandMark } from "@/components/BrandMark";
import { ServiceIcon } from "@/components/ServiceIcon";
import { cn } from "@/lib/utils";

const primaryNavLinks = [
  { label: "Home", href: "/" },
  { label: "Our Work", href: "/work" },
  { label: "About Us", href: "/about" },
  { label: "Our Process", href: "/process" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const servicesOpen = servicesOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;

  const setServicesOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setServicesOpenPath((prevPath) => {
      const curr = prevPath === pathname;
      const resolved = typeof next === "function" ? next(curr) : next;
      return resolved ? pathname : null;
    });
  };

  const setMobileOpen = (next: boolean) => {
    setMobileOpenPath(next ? pathname : null);
  };

  const dropdownContainerRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (servicesOpen) {
          setServicesOpenPath(null);
          servicesButtonRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpenPath(null);
        }
      }
    }

    function handleClickOutside(e: MouseEvent) {
      if (
        servicesOpen &&
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(e.target as Node)
      ) {
        setServicesOpenPath(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [servicesOpen, mobileOpen]);

  // Lock body scroll and move focus when mobile drawer opens
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      mobileCloseRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-300",
        scrolled
          ? "border-b border-white/10 bg-ink/95 backdrop-blur-md"
          : "border-b border-white/5 bg-ink"
      )}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-4 z-[100] rounded bg-lime px-4 py-2 text-sm font-semibold text-ink shadow-lg"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-white transition-opacity hover:opacity-90"
        >
          <BrandMark />
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-white">
              {brandConfig.name}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Software Studio
            </span>
          </div>
        </Link>

        {/* Desktop Primary Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            aria-current={isActive("/") ? "page" : undefined}
            className={cn(
              "px-3.5 py-2 text-sm font-medium transition-colors",
              isActive("/")
                ? "text-lime"
                : "text-white/80 hover:text-white"
            )}
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div
            ref={dropdownContainerRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              ref={servicesButtonRef}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-desktop-menu"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={cn(
                "inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium transition-colors",
                isActive("/services")
                  ? "text-lime"
                  : "text-white/80 hover:text-white"
              )}
            >
              <span>Services</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  servicesOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div
                id="services-desktop-menu"
                className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-2"
              >
                <div className="border border-white/15 bg-ink-surface p-5 shadow-2xl">
                  <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime">
                        Engineering Capabilities
                      </p>
                      <p className="text-xs text-muted">
                        Custom software, web, mobile, e-commerce, and AI systems
                      </p>
                    </div>
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-lime hover:underline"
                    >
                      All Services
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {homeServices.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="group flex items-start gap-3 border border-transparent p-2.5 transition-colors hover:border-white/10 hover:bg-ink-elevated"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-white/10 bg-ink text-lime transition-colors group-hover:border-lime/40">
                          <ServiceIcon icon={service.icon} className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-medium text-white group-hover:text-lime">
                            {service.shortTitle}
                          </span>
                          <span className="line-clamp-1 block text-xs text-muted">
                            {service.tagline}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {primaryNavLinks.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={true}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "px-3.5 py-2 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "text-lime"
                  : "text-white/80 hover:text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/schedule-call"
            prefetch={true}
            className="hidden items-center gap-1.5 border border-white/20 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-lime hover:text-lime xl:inline-flex"
          >
            <span>Book a Call</span>
          </Link>
          <Link
            href="/start-a-project"
            prefetch={true}
            className="hidden items-center gap-2 border border-lime bg-lime px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-white hover:border-white sm:inline-flex"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-white transition-colors hover:border-lime hover:text-lime lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col bg-ink lg:hidden"
        >
          <div className="flex h-20 items-center justify-between border-b border-white/10 px-4 sm:px-6">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 text-white"
            >
              <BrandMark />
              <span className="font-display text-lg font-bold">
                {brandConfig.name}
              </span>
            </Link>
            <button
              ref={mobileCloseRef}
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-white hover:border-lime hover:text-lime"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile"
            className="flex-1 overflow-y-auto px-4 py-6 sm:px-6"
          >
            <ul className="space-y-1">
              <li>
                <Link
                  href="/"
                  className={cn(
                    "block border-b border-white/10 py-3.5 font-display text-xl font-medium",
                    isActive("/") ? "text-lime" : "text-white"
                  )}
                >
                  Home
                </Link>
              </li>

              <li className="border-b border-white/10 py-2">
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className={cn(
                    "flex w-full items-center justify-between py-2 font-display text-xl font-medium",
                    isActive("/services") ? "text-lime" : "text-white"
                  )}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 transition-transform",
                      mobileServicesOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="mt-2 space-y-1 pb-2 pl-3">
                    <Link
                      href="/services"
                      className="block py-2 text-sm font-semibold text-lime"
                    >
                      All Services Overview
                    </Link>
                    {homeServices.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="block py-2 text-sm text-white/80 hover:text-white"
                      >
                        {service.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </li>

              {primaryNavLinks.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "block border-b border-white/10 py-3.5 font-display text-xl font-medium",
                      isActive(item.href) ? "text-lime" : "text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-3">
              <Link
                href="/start-a-project"
                className="flex w-full items-center justify-center gap-2 bg-lime px-5 py-3.5 text-base font-semibold text-ink"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/schedule-call"
                className="flex w-full items-center justify-center gap-2 border border-white/20 px-5 py-3.5 text-base font-semibold text-white"
              >
                <span>Schedule a Call</span>
              </Link>
              <p className="text-center font-mono text-xs text-muted">
                {brandConfig.contact.responseWindow} response window
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
