"use client";

import { Mail, Linkedin, Github, MapPin, FileText } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="px-4 md:px-8 py-4 bg-background">
      <div className="max-w-2xl mx-auto space-y-3">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Zachary Ben D. Hao <span className="text-4xl md:text-5xl">👋</span>
          </h1>

          <p className="text-sm text-muted-foreground">Software Engineer</p>

          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="w-4 h-4 text-accent" />
            <span className="text-sm">Davao city, Philippines</span>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-2">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-2 bg-muted text-foreground border border-muted-foreground/30 rounded hover:bg-accent hover:text-accent-foreground transition-colors duration-300 font-medium text-sm"
          >
            <FileText className="w-4 h-4" />
            Resume
          </a>

          <a
            href="https://linkedin.com/in/zachary-hao-79ab55367"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-muted text-foreground border border-muted-foreground/30 hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href="https://github.com/Ykcazy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-muted text-foreground border border-muted-foreground/30 hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href="mailto:haozachary@gmail.com"
            className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-muted text-foreground border border-muted-foreground/30 hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
