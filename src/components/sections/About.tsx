"use client";

import { motion } from "framer-motion";
import { Code2, Database, Server, Brain, Award, Globe } from "lucide-react";
import { about, languages, certifications } from "@/lib/data";
import Section from "@/components/Section";

const stats = [
  { icon: Code2, label: "Projects", value: "26+" },
  { icon: Server, label: "Backend", value: "Java/Spring" },
  { icon: Database, label: "Databases", value: "3+" },
  { icon: Brain, label: "Math Background", value: "MSc" },
];

export default function About() {
  return (
    <Section
      id="about"
      title="About Me"
      subtitle="Passionate developer with a strong foundation in mathematics and software engineering"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#a1a1aa] text-base sm:text-lg leading-relaxed whitespace-pre-line mb-8">
              {about}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-[#111] border border-[#222] rounded-xl p-4 text-center hover:border-accent/30 transition-all duration-300"
                >
                  <stat.icon
                    size={24}
                    className="mx-auto mb-2 text-accent"
                  />
                  <div className="text-xl font-bold text-[#ededed] mb-1">
                    {stat.value}
                  </div>
                  <div className="text-[#a1a1aa] text-xs">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#111] border border-[#222] rounded-xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Globe size={20} className="text-accent" />
              <h3 className="text-[#ededed] font-semibold">Languages</h3>
            </div>
            <div className="space-y-3">
              {languages.map((lang, index) => (
                <div key={lang} className="flex items-center justify-between">
                  <span className="text-[#a1a1aa] text-sm">{lang}</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-2 rounded-full ${
                          i < 4 ? "bg-accent" : "bg-[#222]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#111] border border-[#222] rounded-xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Award size={20} className="text-accent" />
              <h3 className="text-[#ededed] font-semibold">Certifications</h3>
            </div>
            <div className="space-y-3">
              {certifications.map((cert, index) => (
                <div key={index} className="border-l-2 border-accent pl-3">
                  <p className="text-[#ededed] text-sm font-medium">
                    {cert.name}
                  </p>
                  <p className="text-[#a1a1aa] text-xs">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
