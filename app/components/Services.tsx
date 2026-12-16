"use client";

import { useState } from "react";
import { services } from "../content/services";
import { formatNumber } from "./formatNumber";

export function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-pad" id="services">
      <div className="section-label">Услуги</div>
      {services.map(({ title, description, image }, index) => {
        const expanded = openIndex === index;
        const panelId = `service-${index}`;

        return (
          <div className="service" data-reveal key={title}>
            <h3>
              <button
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpenIndex(expanded ? null : index)}
              >
                <small>{formatNumber(index + 1)}</small>
                {title}
                <span aria-hidden="true">{expanded ? "−" : "+"}</span>
              </button>
            </h3>
            <div id={panelId} hidden={!expanded}>
              <div className="split">
                <p>{description}</p>
                <img loading="lazy" {...image} />
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
