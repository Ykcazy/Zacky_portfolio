"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

const projectsData = [
  {
    title: "Mapúa eTrack+",
    description:
      "Student Engagement Tracker for MMCM Center for Student Advising.",
    technologies: [
      "Python",
      "Node.js",
      "Rest Api",
      "React",
      "Tailwind CSS",
      "Firebase",
    ],
    image: "/Etrack+_01.jpg",
    screenshots: ["/Etrack+_01.jpg", "/Etrack+_02.jpg", "/Etrack+_03.jpg"],
  },
  {
    title: "Mapúa eTrack+ (prototype)",
    description:
      "First version of the Student Engagement Tracker for MMCM CSA. Utilized Snowflake for data warehouse instead Rest api.",
    technologies: ["Html", "PHP", "mySQL", "Snowflake"],
    image: "/Etrack+_proto.jpg",
    screenshots: ["/Etrack+_proto.jpg"],
  },
  {
    title: "Mapúa Care",
    description:
      "Career Alignment recommendation system utilizing semantic matching and skills matching",
    technologies: ["FastApi", "Node.js", "React", "Tailwind CSS", "Supabase"],
    image: "/MapuaCare_01.png",
    screenshots: ["/MapuaCare_01.png", "/MapuaCare_02.png"],
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [currentScreenshot, setCurrentScreenshot] = useState(0);

  const project =
    selectedProject !== null ? projectsData[selectedProject] : null;

  return (
    <section id="projects" className="py-12 px-4 bg-background">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-foreground mb-10 text-center">
          Featured{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Projects
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projectsData.map((proj, idx) => (
            <Card
              key={proj.title}
              className="bg-card border border-border overflow-hidden hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 cursor-pointer group"
              onClick={() => {
                setSelectedProject(idx);
                setCurrentScreenshot(0);
              }}
            >
              <div className="relative overflow-hidden h-48 bg-background">
                <img
                  src={proj.image || "/placeholder.svg"}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-4 space-y-3">
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  {proj.title}
                </h3>

                <p className="text-sm text-foreground/80">{proj.description}</p>

                <div className="flex flex-wrap gap-2">
                  {proj.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-xs hover:bg-accent/20 transition-colors duration-300"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {project && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="max-w-3xl w-full">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 text-white hover:bg-white/20 rounded-lg transition-colors duration-300"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="space-y-4">
              <img
                src={
                  project.screenshots[currentScreenshot] || "/placeholder.svg"
                }
                alt={`${project.title} screenshot ${currentScreenshot + 1}`}
                className="w-full rounded-lg"
              />

              <div className="flex items-center justify-between gap-4">
                <button
                  onClick={() =>
                    setCurrentScreenshot(
                      (prev) =>
                        (prev - 1 + project.screenshots.length) %
                        project.screenshots.length
                    )
                  }
                  className="px-4 py-2 bg-white/20 text-white hover:bg-white/30 rounded-lg transition-colors duration-300"
                >
                  Previous
                </button>

                <span className="text-white text-sm">
                  {currentScreenshot + 1} / {project.screenshots.length}
                </span>

                <button
                  onClick={() =>
                    setCurrentScreenshot(
                      (prev) => (prev + 1) % project.screenshots.length
                    )
                  }
                  className="px-4 py-2 bg-white/20 text-white hover:bg-white/30 rounded-lg transition-colors duration-300"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
