"use client";

import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { FeaturedProject } from "../content/projects";
import { formatNumber } from "./formatNumber";

export function Hero({ slides }: { slides: FeaturedProject[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = slides.length;
  const current = slides[activeIndex];

  function changeSlide(direction: 1 | -1) {
    setActiveIndex((index) => (index + direction + total) % total);
  }

  return (
    <section className="hero" aria-label="Избранные проекты">
      <div className="hero-scene">
        {slides.map(({ image, href }, index) => (
          <img
            key={href}
            {...image}
            aria-hidden={index !== activeIndex}
            className={index === activeIndex ? "active" : ""}
            fetchPriority={index === 0 ? "high" : "low"}
          />
        ))}
      </div>
      <div className="hero-copy">
        <div className="section-label">Архитектура и интерьеры</div>
        <h1 lang="en">
          <span>
            <b>Spaces beyond</b>
          </span>
          <span>
            <b>
              the <em>ordinary.</em>
            </b>
          </span>
        </h1>
        <p>Мы придаём форму свету и тишине.</p>
      </div>

      <div className="hero-bar">
        <div className="slide-controls">
          <button
            data-magnetic
            aria-label="Предыдущий слайд"
            onClick={() => changeSlide(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            data-magnetic
            aria-label="Следующий слайд"
            onClick={() => changeSlide(1)}
          >
            <ArrowRight />
          </button>
          <span>{formatNumber(activeIndex + 1)}</span>
          <div className="slide-progress">
            <div style={{ width: `${((activeIndex + 1) / total) * 100}%` }} />
          </div>
          <span className="opacity-70">{formatNumber(total)}</span>
        </div>
        <a className="scroll-link section-label" href="#studio">
          <ArrowDown size={16} /> Листайте вниз
        </a>
        <a aria-live="polite" href={current.href}>
          {current.name}
          <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}
