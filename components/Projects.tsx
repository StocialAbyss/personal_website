"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";

const techBadge = (tech: string) => (
  <span
    key={tech}
    className="px-2.5 py-1 text-xs font-dm border border-border text-subtle bg-paper hover:border-clay hover:text-clay transition-colors duration-200"
  >
    {tech}
  </span>
);

const MetricsBar = ({
  label,
  value,
  pct,
  animate,
  delay,
}: {
  label: string;
  value: string;
  pct: number;
  animate: boolean;
  delay: number;
}) => (
  <div className="space-y-1.5">
    <div className="flex justify-between items-center">
      <span className="text-xs font-dm text-subtle">{label}</span>
      <span className="text-xs font-dm font-medium text-ink">{value}</span>
    </div>
    <div className="w-full h-1.5 bg-border rounded-full overflow-hidden">
      <div
        className="h-full bg-clay rounded-full transition-all duration-1000 ease-out"
        style={{
          width: animate ? `${pct}%` : "0%",
          transitionDelay: `${delay}ms`,
        }}
      />
    </div>
  </div>
);

export default function Projects() {
  const [headerRef, headerInView] = useInView();
  const [featuredRef, featuredInView] = useInView();
  const [card2Ref, card2InView] = useInView();
  const [card3Ref, card3InView] = useInView();

  return (
    <section id="projects" className="py-24 md:py-32 border-b border-border">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`mb-16 transition-all duration-700 ease-out ${
            headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xs font-dm tracking-[0.2em] uppercase text-subtle mb-4">
            Selected Work
          </p>
          <h2
            className="font-playfair text-4xl md:text-5xl font-semibold text-ink"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Projects
          </h2>
        </div>

        <div className="space-y-6">
          {/* Featured Card — Full Width */}
          <div
            ref={featuredRef as React.RefObject<HTMLDivElement>}
            className={`border border-border bg-paper hover:border-clay/50 transition-all duration-500 group ${
              featuredInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transition: "opacity 0.7s ease, transform 0.7s ease, border-color 0.3s ease" }}
          >
            <div className="grid md:grid-cols-[1fr_320px] divide-y md:divide-y-0 md:divide-x divide-border">
              {/* Left Content */}
              <div className="p-8 md:p-10 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-dm tracking-[0.15em] uppercase text-subtle border border-clay/40 bg-clay/10 text-clay px-2.5 py-1">
                    Featured
                  </span>
                  <span className="text-xs font-dm text-subtle">
                    Internship · ACRA · 2022
                  </span>
                </div>

                <div>
                  <h3
                    className="font-playfair text-2xl md:text-3xl font-semibold text-ink mb-3 leading-tight group-hover:text-clay transition-colors duration-300"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    ML Risk Profiling on Singapore Companies
                  </h3>
                  <p className="text-sm font-dm text-subtle leading-relaxed max-w-lg">
                    Developed machine learning models to flag financial risk
                    indicators from company data registered with ACRA. Applied
                    feature engineering and rigorous model validation techniques
                    to minimise overfitting and improve real-world reliability.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {["Python", "Dataiku", "Feature Engineering", "Model Validation"].map(techBadge)}
                </div>
              </div>

              {/* Right — Metrics Card */}
              <div className="p-8 md:p-10 bg-muted space-y-6">
                <div>
                  <p className="text-xs font-dm tracking-[0.15em] uppercase text-subtle mb-1">
                    Model Performance
                  </p>
                  <p className="text-xs font-dm text-subtle/70">
                    Validation set results
                  </p>
                </div>
                <div className="space-y-5">
                  <MetricsBar label="Precision" value="0.87" pct={87} animate={featuredInView} delay={200} />
                  <MetricsBar label="Recall" value="0.82" pct={82} animate={featuredInView} delay={400} />
                  <MetricsBar label="F1-Score" value="0.84" pct={84} animate={featuredInView} delay={600} />
                </div>
                <div className="pt-2 border-t border-border">
                  <p className="text-xs font-dm text-subtle/70 leading-relaxed">
                    Evaluated across multiple classifiers with cross-validation
                    to ensure generalisability.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Two-column cards row */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Card 2 */}
            <div
              ref={card2Ref as React.RefObject<HTMLDivElement>}
              className={`border border-border bg-paper hover:border-clay/50 transition-all duration-500 p-8 space-y-5 group ${
                card2InView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s, border-color 0.3s ease" }}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-dm text-subtle border border-border px-2.5 py-1">
                  Academic · SIT
                </span>
              </div>
              <div>
                <h3
                  className="font-playfair text-xl font-semibold text-ink mb-3 leading-tight group-hover:text-clay transition-colors duration-300"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Airline Review Sentiment Analysis
                </h3>
                <p className="text-sm font-dm text-subtle leading-relaxed">
                  Built a classification model for analysing sentiment trends in
                  airline customer reviews. Evaluated model performance using
                  precision, recall, and F1-score across multiple NLP
                  approaches.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Python", "Pandas", "NLP"].map(techBadge)}
              </div>
            </div>

            {/* Card 3 */}
            <div
              ref={card3Ref as React.RefObject<HTMLDivElement>}
              className={`border border-border bg-paper hover:border-clay/50 transition-all duration-500 p-8 space-y-5 group ${
                card3InView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s, border-color 0.3s ease" }}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-dm text-subtle border border-border px-2.5 py-1">
                  Attachment · I-Magination Solutions
                </span>
              </div>
              <div>
                <h3
                  className="font-playfair text-xl font-semibold text-ink mb-3 leading-tight group-hover:text-clay transition-colors duration-300"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Company Database Tracker
                </h3>
                <p className="text-sm font-dm text-subtle leading-relaxed">
                  Developed a full-stack .NET MVC application with a SQL backend
                  providing complete CRUD functionality for internal company
                  database management and reporting.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {["C#", ".NET MVC", "SQL"].map(techBadge)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
