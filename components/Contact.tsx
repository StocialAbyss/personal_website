"use client";

import { useState } from "react";
import { useInView } from "@/hooks/useInView";

const contactItems = [
  {
    label: "Email",
    value: "daryllai28@gmail.com",
    href: "mailto:daryllai28@gmail.com",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "/in/daryllaiwhlyk",
    href: "https://www.linkedin.com/in/daryllaiwhlyk/",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "github.com/daryllai28",
    href: "https://github.com/daryllai28",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [headerRef, headerInView] = useInView();
  const [leftRef, leftInView] = useInView(0.1);
  const [rightRef, rightInView] = useInView(0.1);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 md:py-32 border-b border-border bg-paper">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`mb-16 transition-all duration-700 ease-out ${
            headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xs font-dm tracking-[0.2em] uppercase text-subtle mb-4">
            Get in Touch
          </p>
          <h2
            className="font-playfair text-4xl md:text-5xl font-semibold text-ink"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Contact
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Left — Info */}
          <div
            ref={leftRef as React.RefObject<HTMLDivElement>}
            className={`space-y-10 transition-all duration-700 ease-out ${
              leftInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="space-y-4">
              <h3
                className="font-playfair text-3xl md:text-4xl font-semibold text-ink leading-tight"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Let&apos;s work{" "}
                <em className="italic text-clay" style={{ fontFamily: "var(--font-playfair)" }}>
                  together
                </em>
              </h3>
              <p className="text-sm font-dm text-subtle leading-relaxed max-w-sm">
                Whether it&apos;s a data project, a collaboration, or just a
                conversation — I&apos;m always open to connecting with like-minded
                people.
              </p>
            </div>

            {/* Contact Rows */}
            <div className="space-y-0 border-t border-border">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 py-5 border-b border-border group hover:text-clay transition-colors duration-300"
                >
                  <span className="text-subtle group-hover:text-clay transition-colors duration-300">
                    {item.icon}
                  </span>
                  <div>
                    <span className="block text-xs font-dm tracking-[0.15em] uppercase text-subtle mb-0.5">
                      {item.label}
                    </span>
                    <span className="text-sm font-dm text-ink group-hover:text-clay group-hover:underline underline-offset-2 transition-colors duration-300">
                      {item.value}
                    </span>
                  </div>
                  <svg
                    className="w-3.5 h-3.5 text-clay ml-auto opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div
            ref={rightRef as React.RefObject<HTMLDivElement>}
            className={`transition-all duration-700 ease-out delay-150 ${
              rightInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            {submitted ? (
              <div className="h-full flex flex-col items-start justify-center space-y-4 py-12">
                <div className="w-10 h-10 border border-clay flex items-center justify-center bg-clay/10">
                  <svg className="w-5 h-5 text-clay" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h4
                  className="font-playfair text-xl font-semibold text-ink"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Message sent
                </h4>
                <p className="text-sm font-dm text-subtle">
                  Thanks for reaching out — I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-xs font-dm tracking-[0.15em] uppercase text-subtle mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 border border-border bg-muted text-sm font-dm text-ink placeholder:text-subtle/50 focus:outline-none focus:border-clay transition-colors duration-300"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-dm tracking-[0.15em] uppercase text-subtle mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 border border-border bg-muted text-sm font-dm text-ink placeholder:text-subtle/50 focus:outline-none focus:border-clay transition-colors duration-300"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-dm tracking-[0.15em] uppercase text-subtle mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="What's on your mind?"
                    className="w-full px-4 py-3 border border-border bg-muted text-sm font-dm text-ink placeholder:text-subtle/50 focus:outline-none focus:border-clay transition-colors duration-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-clay text-paper text-sm font-dm font-medium tracking-wide hover:bg-ink transition-colors duration-300"
                >
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
