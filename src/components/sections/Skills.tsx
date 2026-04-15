"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Server,
  Monitor,
  Database,
  Cloud,
  TestTube,
  Wrench,
} from "lucide-react";
import { skills } from "@/lib/data";
import SkillBar from "@/components/SkillBar";
import Section from "@/components/Section";

const categories = [
  { key: "backend", label: "Backend", icon: Server },
  { key: "frontend", label: "Frontend", icon: Monitor },
  { key: "database", label: "Databases", icon: Database },
  { key: "devops", label: "DevOps & CI/CD", icon: Cloud },
  { key: "testing", label: "Testing", icon: TestTube },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("backend");

  return (
    <Section
      id="skills"
      title="Technical Skills"
      subtitle="Technologies and tools I use to build exceptional software"
      className="bg-[#0a0a0a]"
    >
      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12">
        {categories.map((category) => (
          <button
            key={category.key}
            onClick={() => setActiveCategory(category.key)}
            className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm font-medium transition-all duration-300 ${
              activeCategory === category.key
                ? "bg-gradient-to-r from-[#10b981] to-[#3b82f6] text-white shadow-lg"
                : "bg-[#111] text-[#a1a1aa] border border-[#222] hover:border-accent/50"
            }`}
          >
            <category.icon size={16} />
            <span className="hidden sm:inline">{category.label}</span>
            <span className="sm:hidden">{category.label.split(" ")[0]}</span>
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      {activeCategory !== "tools" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {(
            skills[activeCategory as keyof typeof skills] as {
              name: string;
              level: number;
            }[]
          ).map((skill, index) => (
            <SkillBar
              key={skill.name}
              name={skill.name}
              level={skill.level}
              index={index}
            />
          ))}
        </div>
      )}

      {/* Tools Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-16 text-center"
      >
        <div className="flex items-center justify-center gap-2 mb-6">
          <Wrench size={20} className="text-accent" />
          <h3 className="text-[#ededed] font-semibold text-lg">
            Tools & Methodologies
          </h3>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {skills.tools.map((tool, index) => (
            <motion.span
              key={tool}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="px-4 py-2 bg-[#111] border border-[#222] rounded-full text-[#a1a1aa] text-sm hover:border-accent/50 hover:text-accent transition-all duration-200"
            >
              {tool}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
