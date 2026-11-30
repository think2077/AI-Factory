"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, Menu, X } from "lucide-react";

const navigation = [
  { href: "/#discover", label: "发现工具" },
  { href: "/#categories", label: "分类" },
  { href: "/#featured", label: "精选" },
  { href: "/#guides", label: "指南", icon: true },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      // keep Tab inside the drawer while it is open
      if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="container nav-shell">
          <Link href="/" className="brand" aria-label="AI Factory 首页">
            <span className="brand-mark">
              <img src="/brand/logo-mark.png" alt="" width={38} height={37} decoding="async" />
            </span>
            <span>AI Factory</span>
          </Link>

          <nav className="desktop-nav" aria-label="主导航">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.icon && <BookOpen size={16} aria-hidden="true" />}
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <Link href="/#discover" className="primary-button small">
              开始探索
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <button
              ref={triggerRef}
              type="button"
              className="menu-button"
              aria-label="打开菜单"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(true)}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-nav"
          className="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="站点导航"
        >
          <button
            type="button"
            className="mobile-nav-backdrop"
            aria-label="关闭菜单"
            onClick={close}
          />
          <div ref={panelRef} className="mobile-nav-panel">
            <div className="mobile-nav-head">
              <Link href="/" className="brand" aria-label="AI Factory 首页" onClick={() => setOpen(false)}>
                <span className="brand-mark">
                  <img src="/brand/logo-mark.png" alt="" width={32} height={31} decoding="async" />
                </span>
                <span>AI Factory</span>
              </Link>
              <button
                ref={closeRef}
                type="button"
                className="mobile-nav-close"
                aria-label="关闭菜单"
                onClick={close}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                onClick={() => setOpen(false)}
              >
                {item.label}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            ))}
            <Link href="/#discover" className="primary-button" onClick={() => setOpen(false)}>
              开始探索
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
