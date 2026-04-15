import { motion } from "framer-motion";

interface SkillBarProps {
  name: string;
  level: number;
  index: number;
}

export default function SkillBar({ name, level, index }: SkillBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[#ededed] font-medium text-sm group-hover:text-accent transition-colors">
          {name}
        </span>
        <span className="text-[#a1a1aa] text-xs font-mono">{level}%</span>
      </div>
      <div className="h-2 bg-[#111] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.05 + 0.2, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-[#10b981] to-[#3b82f6] rounded-full"
        />
      </div>
    </motion.div>
  );
}
