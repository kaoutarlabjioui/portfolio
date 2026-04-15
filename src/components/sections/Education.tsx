"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { education, certifications } from "@/lib/data";
import Section from "@/components/Section";

export default function Education() {
  return (
    <Section
      id="education"
      title="Education & Certifications"
      subtitle="Academic background and professional certifications"
      className="bg-[#0a0a0a]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Education */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap size={28} className="text-accent" />
            <h3 className="text-2xl font-bold text-[#ededed]">Education</h3>
          </div>
          <div className="space-y-4">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-[#111] border border-[#222] rounded-xl p-5 hover:border-accent/30 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <h4 className="text-[#ededed] font-semibold">
                      {edu.degree}
                    </h4>
                    <p className="text-[#a1a1aa] text-sm">{edu.institution}</p>
                  </div>
                  <span className="text-[#a1a1aa] text-xs font-mono whitespace-nowrap">
                    {edu.period}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <Award size={28} className="text-accent" />
            <h3 className="text-2xl font-bold text-[#ededed]">
              Certifications
            </h3>
          </div>
          <div className="space-y-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-accent/20 rounded-xl p-6 glow"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#10b981] to-[#3b82f6] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award size={24} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-[#ededed] font-semibold mb-1">
                      {cert.name}
                    </h4>
                    <p className="text-[#a1a1aa] text-sm">{cert.issuer}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Math Background Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-[#222] rounded-xl p-6"
          >
            <h4 className="text-[#ededed] font-semibold mb-3 flex items-center gap-2">
              <span className="text-accent">📐</span> Strong Mathematical
              Foundation
            </h4>
            <p className="text-[#a1a1aa] text-sm leading-relaxed">
              Master&apos;s degree in Mathematical Analysis, Statistics, and
              Geometry. This background provides exceptional problem-solving
              skills, algorithm design capabilities, and analytical thinking for
              software development.
            </p>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
