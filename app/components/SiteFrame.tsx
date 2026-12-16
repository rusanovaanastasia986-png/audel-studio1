"use client";

import { useRef, type ReactNode } from "react";
import { ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";
import { PageMotion } from "../motion/PageMotion";

const links = [
  ["studio", "Студия"],
  ["projects", "Проекты"],
  ["philosophy", "Философия"],
  ["contact", "Контакты"],
] as const;

function NavigationLinks() {
  return links.map(([id, label]) => (
    <a key={id} href={`/#${id}`}>
      {label}
    </a>
  ));
}

function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  return (
    <>
      <a href="#main" className="skip-link">
        Перейти к содержанию
      </a>
      <header>
        <a className="logo" href="/#top">
          AUREL<sup>®</sup>
        </a>
        <nav>
          <NavigationLinks />
        </nav>
        <a className="outline-button" data-magnetic href="/#contact">
          Связаться <ArrowUpRight size={17} />
        </a>
        <button
          aria-label="Открыть меню"
          className="menu-toggle"
          onClick={() => menu.current?.showModal()}
        >
          <Menu />
        </button>
      </header>
      <dialog
        aria-label="Навигация"
        ref={menu}
        onClick={() => menu.current?.close()}
      >
        <button aria-label="Закрыть меню">
          <X />
        </button>
        <NavigationLinks />
      </dialog>
      <div id="progress" />
      <div id="cursor" />
    </>
  );
}

const shareLinks = [
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/sharing/share-offsite/?url=",
  },
  { label: "X", url: "https://twitter.com/intent/tweet?url=" },
];

function Footer() {
  return (
    <footer className="theme-dark">
      <div className="flex flex-wrap gap-8 justify-between">
        <div>
          Независимый концепт для портфолио
          <br />
          hello@aurel.example
        </div>
        <div className="grid gap-2">
          <NavigationLinks />
        </div>
        <div>
          Поделиться
          {shareLinks.map(({ label, url }) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noopener"
              onClick={(event) => {
                event.currentTarget.href =
                  url + encodeURIComponent(window.location.href);
              }}
            >
              {label} ↗
            </a>
          ))}
        </div>
        <a className="self-start" href="#top">
          Наверх <ArrowUp size={16} />
        </a>
      </div>
      <div className="footer-logo">AUREL</div>
    </footer>
  );
}

type SiteFrameProps = {
  children: ReactNode;
  home?: boolean;
};

export function SiteFrame({ children, home = false }: SiteFrameProps) {
  return (
    <div id="top">
      <PageMotion home={home} />
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
