import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";

interface TimelineItemProps {
  title: string;
  subtitle: string;
  period: string;
  location?: string;
  description: string;
  technologies?: string[];
  index: number;
}

export default function TimelineItem({
  title,
  subtitle,
  period,
  location,
  description,
  technologies,
  index,
}: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 sm:pl-12 pb-12 last:pb-0 group"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-1 sm:left-0 sm:top-1">
        <div className="w-3 h-3 bg-accent rounded-full border-4 border-[#0a0a0a] group-hover:scale-125 transition-transform duration-300" />
        {index > 0 && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-px h-full bg-[#222]" />
        )}
      </div>

      {/* Content */}
      <div className="bg-[#111] border border-[#222] rounded-xl p-5 sm:p-6 hover:border-accent/30 transition-all duration-300">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[#ededed]">
              {title}
            </h3>
            <p className="text-accent font-medium text-sm">{subtitle}</p>
          </div>
          <div className="flex items-center gap-4 text-[#a1a1aa] text-sm">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              {period}
            </span>
            {location && (
              <span className="flex items-center gap-1.5">
                <MapPin size={14} />
                {location}
              </span>
            )}
          </div>
        </div>

        <p className="text-[#a1a1aa] text-sm sm:text-base leading-relaxed mb-4">
          {description}
        </p>

        {technologies && technologies.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 bg-[#1a1a1a] text-[#a1a1aa] text-xs rounded-full border border-[#222]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
