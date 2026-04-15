"use client";

import { projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/Section";

export default function Projects() {
  const featuredProject = projects.find((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      title="Featured Projects"
      subtitle="A showcase of my work demonstrating full-stack development expertise"
      className="bg-[#0a0a0a]"
    >
      {/* Featured Project */}
      {featuredProject && (
        <div className="mb-12">
          <ProjectCard
            title={featuredProject.title}
            subtitle={featuredProject.subtitle}
            description={featuredProject.description}
            highlights={featuredProject.highlights}
            technologies={featuredProject.technologies}
            featured
            year={featuredProject.year}
            index={0}
          />
        </div>
      )}

      {/* Other Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {otherProjects.map((project, index) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            subtitle={project.subtitle}
            description={project.description}
            highlights={project.highlights}
            technologies={project.technologies}
            year={project.year}
            index={index + 1}
          />
        ))}
      </div>
    </Section>
  );
}
