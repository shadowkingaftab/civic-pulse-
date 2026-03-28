import { motion } from "framer-motion";

export default function MetricCard({ icon, label, value, subtitle, color = "primary", delay = 0 }) {
  const colorMap = {
    primary: "from-[#1E3A8A]/10 to-[#1E3A8A]/5 border-[#1E3A8A]/20 text-[#1E3A8A]",
    secondary: "from-[#0D9488]/10 to-[#0D9488]/5 border-[#0D9488]/20 text-[#0D9488]",
    accent: "from-[#F97316]/10 to-[#F97316]/5 border-[#F97316]/20 text-[#F97316]",
    purple: "from-[#7C3AED]/10 to-[#7C3AED]/5 border-[#7C3AED]/20 text-[#7C3AED]",
  };

  const iconBgMap = {
    primary: "bg-[#1E3A8A]/10",
    secondary: "bg-[#0D9488]/10",
    accent: "bg-[#F97316]/10",
    purple: "bg-[#7C3AED]/10",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br ${colorMap[color]} 
        backdrop-blur-sm p-6 cursor-default`}
      style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06)" }}
    >
      <div className="absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 rounded-full bg-white/30 blur-2xl" />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={`w-11 h-11 rounded-xl ${iconBgMap[color]} flex items-center justify-center text-xl`}>
            {icon}
          </div>
        </div>
        <div className="text-3xl font-bold tracking-tight mb-1">{value.toLocaleString()}</div>
        <div className="text-sm font-semibold opacity-80">{label}</div>
        {subtitle && <div className="text-xs opacity-60 mt-1">{subtitle}</div>}
      </div>
    </motion.div>
  );
}