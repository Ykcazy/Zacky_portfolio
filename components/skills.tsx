"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PythonWordmark } from "./icons/python";
import { NextjsDark } from "./icons/nextjs";
import { Nodejs } from "./icons/nodejs";
import { Firebase } from "./icons/firebase";
import { React as ReactIcon } from "./icons/react";
import { Java } from "./icons/java";
import { Azuresqldatabase } from "./icons/azuresql";
import { TypescriptIcon, Tailwindcss } from "./icons/frontend-icons";

const skillCategories = {
  Frontend: [
    { name: "React", icon: ReactIcon },
    { name: "Next.js", icon: NextjsDark },
    { name: "TypeScript", icon: TypescriptIcon },
    { name: "Tailwind CSS", icon: Tailwindcss },
  ],
  Backend: [
    { name: "Python", icon: PythonWordmark },
    { name: "Java", icon: Java },
    { name: "Node.js", icon: Nodejs },
  ],
  Database: [
    { name: "Firebase", icon: Firebase },
    { name: "Azure SQL", icon: Azuresqldatabase },
  ],
};

export default function Skills() {
  const [currentPages, setCurrentPages] = useState<Record<string, number>>({
    Frontend: 0,
    Backend: 0,
    Database: 0,
  });

  const skillsPerPage = 4;

  const handlePrevious = (category: string) => {
    setCurrentPages((prev) => ({
      ...prev,
      [category]: Math.max(0, prev[category] - 1),
    }));
  };

  const handleNext = (category: string, totalSkills: number) => {
    const maxPage = Math.ceil(totalSkills / skillsPerPage) - 1;
    setCurrentPages((prev) => ({
      ...prev,
      [category]: Math.min(maxPage, prev[category] + 1),
    }));
  };

  return (
    <section id="skills" className="py-12 px-4 bg-background">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-foreground mb-10 text-center">
          Technical{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Skills
          </span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {Object.entries(skillCategories).map(([category, skills]) => {
            const currentPage = currentPages[category] || 0;
            const startIndex = currentPage * skillsPerPage;
            const visibleSkills = skills.slice(startIndex, startIndex + skillsPerPage);
            const totalPages = Math.ceil(skills.length / skillsPerPage);
            const hasMultiplePages = totalPages > 1;

            return (
              <div
                key={category}
                className="p-6 rounded-lg border border-border bg-card hover:border-accent/50 transition-colors duration-300 flex flex-col"
              >
                <h3 className="text-lg font-bold text-foreground mb-6 text-center">
                  {category}
                </h3>

                <div className="grid grid-cols-2 gap-4 min-h-[200px] mb-4">
                  {visibleSkills.map((skill) => {
                    const IconComponent = skill.icon;
                    return (
                      <div
                        key={skill.name}
                        className="flex flex-col items-center justify-center gap-2 p-3 rounded-md bg-background border border-border/50 hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 h-[120px]"
                      >
                        <IconComponent className="w-8 h-8" />
                        <span className="text-xs text-center text-foreground font-medium">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {hasMultiplePages && (
                  <div className="flex items-center justify-center gap-3 mt-auto">
                    <button
                      onClick={() => handlePrevious(category)}
                      disabled={currentPage === 0}
                      className="p-2 rounded-lg hover:bg-accent/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      aria-label="Previous skills"
                    >
                      <ChevronLeft className="w-4 h-4 text-accent" />
                    </button>
                    <span className="text-xs text-muted-foreground">
                      {currentPage + 1} / {totalPages}
                    </span>
                    <button
                      onClick={() => handleNext(category, skills.length)}
                      disabled={currentPage === totalPages - 1}
                      className="p-2 rounded-lg hover:bg-accent/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      aria-label="Next skills"
                    >
                      <ChevronRight className="w-4 h-4 text-accent" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
