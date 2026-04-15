"use client";

import { experience } from "@/lib/data";
import TimelineItem from "@/components/TimelineItem";
import Section from "@/components/Section";

export default function Experience() {
  return (
    <Section
      id="experience"
      title="Professional Experience"
      subtitle="My journey in the tech industry"
      className="bg-[#0a0a0a]"
    >
      <div className="max-w-3xl mx-auto">
        {experience.map((exp, index) => (
          <TimelineItem
            key={exp.company}
            title={exp.role}
            subtitle={exp.company}
            period={exp.period}
            location={exp.location}
            description={exp.description}
            technologies={exp.technologies}
            index={index}
          />
        ))}
      </div>
    </Section>
  );
}
