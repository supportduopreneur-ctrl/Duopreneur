"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { homeServices } from "@/data/services";
import { BrandMark, BrandWordmark } from "@/components/BrandMark";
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
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        "sticky top-0 z-50 w-full transition-all duration-200",
        scrolled
          ? "border-b border-line bg-canvas/85 shadow-warm-sm backdrop-blur-md"
          : "border-b border-line/60 bg-canvas/70 backdrop-blur-xs"
      )}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-4 z-[100] rounded-lg bg-emerald-brand px-4 py-2 text-sm font-semibold text-white shadow-lg"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:gap-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          prefetch={true}
          className="group flex min-w-0 items-center gap-2.5 transition-opacity hover:opacity-90 sm:gap-3"
        >
          <BrandMark className="h-8 sm:h-9" />
          <div className="flex min-w-0 flex-col">
            <BrandWordmark className="text-base leading-none sm:text-lg" />
            <span className="mt-1 truncate font-mono text-[8.5px] font-medium uppercase tracking-[0.12em] text-muted sm:text-[9px] sm:tracking-[0.14em]">
              {brandConfig.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Primary Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            prefetch={true}
            aria-current={isActive("/") ? "page" : undefined}
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
              isActive("/")
                ? "bg-elevated font-semibold text-emerald-deep"
                : "text-slate-ink/80 hover:bg-surface hover:text-emerald-brand"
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
                "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                isActive("/services")
                  ? "bg-elevated font-semibold text-emerald-deep"
                  : "text-slate-ink/80 hover:bg-surface hover:text-emerald-brand"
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
                className="absolute left-1/2 top-full w-[640px] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-2"
              >
                <div className="rounded-2xl border border-line bg-white p-5 shadow-2xl">
                  <div className="mb-3 flex items-center justify-between border-b border-line pb-3">
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-brand">
                        Engineering Capabilities
                      </p>
                      <p className="text-xs text-muted">
                        Custom software, web, mobile, e-commerce, and AI systems
                      </p>
                    </div>
                    <Link
                      href="/services"
                      prefetch={true}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-deep hover:underline"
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
                        prefetch={true}
                        className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-colors hover:border-line hover:bg-surface"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-emerald-brand transition-colors group-hover:border-emerald-brand/40 group-hover:bg-white">
                          <ServiceIcon icon={service.icon} className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-slate-ink group-hover:text-emerald-brand">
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
                "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "bg-elevated font-semibold text-emerald-deep"
                  : "text-slate-ink/80 hover:bg-surface hover:text-emerald-brand"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            href="/schedule-call"
            prefetch={true}
            className="hidden items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-xs font-bold text-slate-ink shadow-warm-sm transition-all hover:border-emerald-brand hover:text-emerald-brand xl:inline-flex"
          >
            <span>Book a Call</span>
          </Link>
          <Link
            href="/start-a-project"
            prefetch={true}
            className="hidden items-center gap-2 rounded-full bg-slate-ink px-5 py-2.5 text-sm font-bold text-cream shadow-warm-md transition-all hover:bg-[#143A2C] hover:shadow-warm-lg sm:inline-flex"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4 text-lime-accent" aria-hidden="true" />
          </Link>

          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-slate-ink transition-colors hover:border-emerald-brand hover:text-emerald-brand lg:hidden"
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
          className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden"
        >
          <div className="flex h-16 items-center justify-between border-b border-line px-4 sm:h-20 sm:px-6">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex min-w-0 items-center gap-2.5 sm:gap-3"
            >
              <BrandMark className="h-8 sm:h-9" />
              <BrandWordmark className="text-base sm:text-lg" />
            </Link>
            <button
              ref={mobileCloseRef}
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-slate-ink hover:border-emerald-brand"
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
                    "block border-b border-line py-3.5 font-display text-xl font-medium",
                    isActive("/") ? "text-emerald-brand" : "text-slate-ink"
                  )}
                >
                  Home
                </Link>
              </li>

              <li className="border-b border-line py-2">
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className={cn(
                    "flex w-full items-center justify-between py-2 font-display text-xl font-medium",
                    isActive("/services")
                      ? "text-emerald-brand"
                      : "text-slate-ink"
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
                      className="block py-2 text-sm font-semibold text-emerald-brand"
                    >
                      All Services Overview
                    </Link>
                    {homeServices.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="block py-2 text-sm text-muted hover:text-slate-ink"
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
                      "block border-b border-line py-3.5 font-display text-xl font-medium",
                      isActive(item.href)
                        ? "text-emerald-brand"
                        : "text-slate-ink"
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
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-brand px-5 py-3.5 text-base font-semibold text-white"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/schedule-call"
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface px-5 py-3.5 text-base font-semibold text-slate-ink"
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
