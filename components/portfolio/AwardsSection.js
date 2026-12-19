"use client";

import { FiArrowUpRight } from "react-icons/fi";
import { awards } from "../../lib/awards";
import FadeIn from "./FadeIn";

export default function AwardsSection() {
  return (
    <section id="awards" className="py-24 border-t border-border">
      <div className="section-container">
        <FadeIn>
          <div className="mb-12">
            <p className="section-label">Recognition</p>
            <h2 className="section-title">Awards</h2>
          </div>
        </FadeIn>

        <div className="space-y-0">
          {awards.map((item, index) => (
            <FadeIn key={item.id} delay={index * 0.06}>
              <div
                className={`grid md:grid-cols-[200px_1fr] gap-4 md:gap-8 py-8 ${
                  index !== awards.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div className="text-sm font-mono text-muted whitespace-nowrap">
                  {item.year}
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-medium">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
                      >
                        {item.title}
                        <FiArrowUpRight size={16} />
                      </a>
                    ) : (
                      item.title
                    )}
                  </h3>
                  <p className="text-muted">{item.issuer}</p>
                  {item.description && (
                    <p className="text-sm text-muted pt-1 max-w-2xl leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
