"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";

const experienceData = {
  work: [
    {
      id: 1,
      company: "Association of Proactive Innovators",
      role: "Logistics Head Officer, treasurer",
      logo: "API",
      period: "2023-2024",
      achievements: [
        "Sourced, negotiated, and confirmed orders with external suppliers for all merchandise and food required for events.",
        "Managed all event day logistics, including venue preparation, food distribution, and freebies to ensure a smooth attendee experience.",
        "Managed all organizational finances and ensured records were kept for member fees and vendor payments.",
        "Responded to all members' inquiries about financial status, payments, and budgets.",
      ],
    },
    {
      id: 2,
      company:
        "Google Developer Student Club - Mapúa Malayan Colleges Mindanao",
      role: "Assistant Logistics Officer",
      logo: "GDSC",
      period: "2022-2024",
      achievements: [
        "Coordinated with the Head Officer in preparing and setting up venues for several club workshops and events.",
        "Ensured all event materials, freebies, and food were ready and distributed correctly to participants.",
        "Provided on-site contact to resolve logistical problems and assist attendees to ensure that events ran smoothly.",
      ],
    },
  ],
  education: [
    {
      id: 1,
      company: "Mapúa Malayan Colleges Mindanao ",
      role: "Bachelor of Science, Computer Science",
      logo: "MMCM",
      period: "Expected Graduation: May 2026",
      achievements: ["President's List (1 term), Dean's List (6 terms)"],
    },
    {
      id: 2,
      company: "Davao Christian Highschool",
      role: "High School Diploma",
      logo: "DCHS",
      period: "Graduation: May 2018",
      achievements: ["Graduated with honor"],
    },
  ],
};

export default function Experience() {
  const [activeTab, setActiveTab] = useState("work");

  const items =
    activeTab === "work" ? experienceData.work : experienceData.education;

  return (
    <section id="experience" className="px-4 md:px-8 py-6 bg-background">
      <div className="max-w-2xl mx-auto">
        <div className="flex gap-4 mb-6 border-b border-border">
          <button
            onClick={() => setActiveTab("work")}
            className={`px-4 py-2 font-medium transition-colors duration-300 ${
              activeTab === "work"
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Experience
          </button>
          <button
            onClick={() => setActiveTab("education")}
            className={`px-4 py-2 font-medium transition-colors duration-300 ${
              activeTab === "education"
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Education
          </button>
        </div>

        <div className="border border-border rounded-lg bg-card p-4 h-[600px] overflow-y-auto">
          <div className="space-y-6">
            {items.map((item) => (
              <Card
                key={item.id}
                className="bg-background border border-border/50 p-5 hover:shadow-lg hover:shadow-accent/20 transition-all duration-300"
              >
                <div className="flex gap-4 mb-3">
                  {/* Company Logo Circle */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-primary-foreground">
                      {item.logo}
                    </span>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-bold text-foreground">
                          {item.company}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {item.role}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {item.period}
                      </span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 ml-16">
                  {item.achievements.map((achievement, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-foreground/80 flex gap-3"
                    >
                      <span className="text-accent mt-1">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
