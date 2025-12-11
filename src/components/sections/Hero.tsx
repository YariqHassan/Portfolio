"use client";

import { Container } from "@/components/ui";
import { personalInfo, socialLinks } from "@/data/portfolio";
import { Github, ArrowDown, Mail } from "lucide-react";

/**
 * Hero section - main landing area with introduction
 */
export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-16 md:pt-20"
    >
      <Container className="py-16 md:py-24">
        <div className="max-w-3xl">
          {/* Greeting */}
          <p className="text-muted mb-2 animate-fade-in">Hello, I&apos;m</p>

          {/* Name */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 animate-fade-in-up">
            {personalInfo.name}
          </h1>

          {/* Title */}
          <p className="text-xl md:text-2xl text-muted mb-6 animate-fade-in-up animation-delay-100">
            {personalInfo.title}
          </p>

          {/* Bio */}
          <p className="text-muted leading-relaxed mb-8 max-w-2xl animate-fade-in-up animation-delay-200">
            {personalInfo.bio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-12 animate-fade-in-up animation-delay-300">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-all duration-200"
            >
              <Mail className="w-4 h-4 mr-2" />
              Get in Touch
            </a>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-lg border border-border bg-transparent hover:bg-accent transition-all duration-200"
            >
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </a>
          </div>

          {/* Status */}
          <div className="flex items-center gap-2 text-sm text-muted animate-fade-in-up animation-delay-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Available for freelance work
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <a href="#about" className="text-muted hover:text-foreground transition-colors">
            <ArrowDown className="w-5 h-5" />
          </a>
        </div>
      </Container>
    </section>
  );
}
