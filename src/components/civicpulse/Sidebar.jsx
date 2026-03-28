import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download, Rocket, Activity, Shield } from "lucide-react";
import { CRISIS_TYPES } from "@/lib/volunteerData";

export default function Sidebar({ selectedCrisis, onCrisisChange, onDeploy, onExport, deployedCount }) {
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="w-72 shrink-0 bg-[#1E293B] text-white min-h-screen p-6 flex flex-col"
    >
      {/* Logo */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0D9488] to-[#06B6D4] flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">CivicPulse</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-medium">Volunteer Engine</p>
          </div>
        </div>
      </div>

      {/* Crisis Filter */}
      <div className="mb-8">
        <h2 className="text-[10px] uppercase tracking-[0.15em] text-slate-400 font-semibold mb-3 flex items-center gap-2">
          <Shield className="w-3 h-3" /> Mission Type
        </h2>
        <div className="space-y-1.5">
          {CRISIS_TYPES.map(crisis => (
            <button
              key={crisis.value}
              onClick={() => onCrisisChange(crisis.value)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-3
                ${selectedCrisis === crisis.value
                  ? "bg-[#0D9488] text-white shadow-lg shadow-[#0D9488]/20"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
            >
              <span className="text-base">{crisis.icon}</span>
              {crisis.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mb-8 p-4 rounded-xl bg-white/5 border border-white/10">
        <div className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold mb-2">
          Deployed Teams
        </div>
        <div className="text-3xl font-bold text-[#0D9488]">{deployedCount}</div>
        <div className="text-xs text-slate-400 mt-1">volunteers in the field</div>
      </div>

      {/* Actions */}
      <div className="space-y-3 mt-auto">
        <Button
          onClick={onDeploy}
          className="w-full bg-gradient-to-r from-[#0D9488] to-[#06B6D4] hover:from-[#0F766E] hover:to-[#0891B2] text-white font-semibold h-11 rounded-xl shadow-lg shadow-[#0D9488]/20 transition-all duration-300 hover:-translate-y-0.5"
        >
          <Rocket className="w-4 h-4 mr-2" />
          Deploy Team
        </Button>
        <Button
          onClick={onExport}
          variant="outline"
          className="w-full border-white/20 text-slate-300 hover:bg-white/10 hover:text-white h-10 rounded-xl"
        >
          <Download className="w-4 h-4 mr-2" />
          Download Report
        </Button>
      </div>
    </motion.aside>
  );
}