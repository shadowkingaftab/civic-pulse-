import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { MapPin, Clock, Zap } from "lucide-react";

const SKILL_COLORS = {
  Medical: "bg-red-50 text-red-700 border-red-200",
  Driving: "bg-blue-50 text-blue-700 border-blue-200",
  Logistics: "bg-amber-50 text-amber-700 border-amber-200",
  Teaching: "bg-purple-50 text-purple-700 border-purple-200",
  Cooking: "bg-orange-50 text-orange-700 border-orange-200",
  Swimming: "bg-cyan-50 text-cyan-700 border-cyan-200",
  "First Aid": "bg-pink-50 text-pink-700 border-pink-200",
  Communication: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

function VolunteerRow({ volunteer, onToggleDeploy, isCritical, index }) {
  return (
    <motion.tr
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10 }}
      transition={{ duration: 0.2, delay: index * 0.02 }}
      className={`group border-b border-border/50 transition-colors hover:bg-muted/50 
        ${isCritical ? "bg-[#F97316]/[0.04]" : ""}
        ${volunteer.deployed ? "opacity-60" : ""}`}
    >
      <td className="py-3.5 px-4">
        <Checkbox
          checked={volunteer.deployed}
          onCheckedChange={() => onToggleDeploy(volunteer.id)}
          disabled={volunteer.status === "Busy"}
        />
      </td>
      <td className="py-3.5 px-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
            {volunteer.name.split(" ").map(n => n[0]).join("")}
          </div>
          <div>
            <div className="font-semibold text-sm text-foreground">{volunteer.name}</div>
            <div className="text-xs text-muted-foreground flex items-center gap-1">
              <MapPin className="w-3 h-3" /> {volunteer.location}
            </div>
          </div>
        </div>
      </td>
      <td className="py-3.5 px-4">
        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${SKILL_COLORS[volunteer.primary_skill] || "bg-gray-50 text-gray-700 border-gray-200"}`}>
          {volunteer.primary_skill}
        </span>
      </td>
      <td className="py-3.5 px-4">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
          volunteer.deployed
            ? "bg-[#1E3A8A]/10 text-[#1E3A8A]"
            : volunteer.status === "Available"
            ? "bg-emerald-50 text-emerald-700"
            : "bg-slate-100 text-slate-500"
        }`}>
          <span className={`w-1.5 h-1.5 rounded-full ${
            volunteer.deployed
              ? "bg-[#1E3A8A]"
              : volunteer.status === "Available"
              ? "bg-emerald-500"
              : "bg-slate-400"
          }`} />
          {volunteer.deployed ? "Deployed" : volunteer.status}
        </span>
      </td>
      <td className="py-3.5 px-4">
        <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
          <Clock className="w-3.5 h-3.5 text-muted-foreground" />
          {volunteer.hours_pledged}h
        </div>
      </td>
      <td className="py-3.5 px-4">
        <div className="flex items-center gap-1.5 text-sm text-secondary font-medium">
          <Zap className="w-3.5 h-3.5" />
          {volunteer.hours_pledged * 5}
        </div>
      </td>
    </motion.tr>
  );
}

export default function VolunteerTable({ volunteers, onToggleDeploy, criticalSkills = [] }) {
  const sorted = [...volunteers].sort((a, b) => {
    const aIsCritical = criticalSkills.includes(a.primary_skill) ? 1 : 0;
    const bIsCritical = criticalSkills.includes(b.primary_skill) ? 1 : 0;
    if (bIsCritical !== aIsCritical) return bIsCritical - aIsCritical;
    if (a.deployed !== b.deployed) return a.deployed ? 1 : -1;
    return 0;
  });

  return (
    <div className="rounded-2xl border border-border/60 bg-card overflow-hidden"
      style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.03)" }}>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider w-12">Deploy</th>
              <th className="py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Volunteer</th>
              <th className="py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Skill</th>
              <th className="py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
              <th className="py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Hours</th>
              <th className="py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Impact</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout">
              {sorted.map((v, i) => (
                <VolunteerRow
                  key={v.id}
                  volunteer={v}
                  onToggleDeploy={onToggleDeploy}
                  isCritical={criticalSkills.includes(v.primary_skill)}
                  index={i}
                />
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
      {sorted.length === 0 && (
        <div className="py-16 text-center text-muted-foreground">
          <div className="text-4xl mb-3">🔍</div>
          <div className="font-medium">No volunteers match this crisis type</div>
          <div className="text-sm mt-1">Try selecting a different crisis filter</div>
        </div>
      )}
    </div>
  );
}