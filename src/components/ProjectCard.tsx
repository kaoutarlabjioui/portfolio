import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";

interface ProjectCardProps {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  technologies: string[];
  featured?: boolean;
  year: string;
  index: number;
}

export default function ProjectCard({
  title,
  subtitle,
  description,
  highlights,
  technologies,
  featured = false,
  year,
  index,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative rounded-2xl border transition-all duration-300 hover:border-accent/50 ${
        featured
          ? "bg-gradient-to-br from-[#111] to-[#0a0a0a] border-accent/30 glow col-span-1 md:col-span-2 lg:col-span-3"
          : "bg-[#111] border-[#222]"
      } p-6 sm:p-8`}
    >
      {featured && (
        <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 bg-gradient-to-r from-[#10b981] to-[#3b82f6] text-white text-xs sm:text-sm font-bold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full flex items-center gap-1.5 shadow-lg">
          <Star size={14} fill="white" />
          Featured Project
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#ededed] mb-1">
            {title}
          </h3>
          <p className="text-accent font-medium text-sm">{subtitle}</p>
        </div>
        <span className="text-[#a1a1aa] text-sm font-mono">{year}</span>
      </div>

      <p className="text-[#a1a1aa] text-sm sm:text-base leading-relaxed mb-6">
        {description}
      </p>

      {/* Highlights */}
      <div className="mb-6">
        <h4 className="text-[#ededed] font-semibold text-sm mb-3">
          Key Features
        </h4>
        <ul className="space-y-2">
          {highlights.map((highlight, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-[#a1a1aa] text-sm"
            >
              <span className="text-accent mt-1.5 w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0" />
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies */}
      <div className="flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 bg-[#1a1a1a] text-[#a1a1aa] text-xs rounded-full border border-[#222] hover:border-accent/50 hover:text-accent transition-all duration-200"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
