import { useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import MetricCard from "../components/civicpulse/MetricCard";
import VolunteerTable from "../components/civicpulse/VolunteerTable";
import SkillsPieChart from "../components/civicpulse/SkillsPieChart";
import LocationBarChart from "../components/civicpulse/LocationBarChart";
import Sidebar from "../components/civicpulse/Sidebar";
import MobileSidebar from "../components/civicpulse/MobileSidebar";
import DeploySuccess from "../components/civicpulse/DeploySuccess";
import {
  generateVolunteers,
  filterVolunteers,
  getMetrics,
  getSkillDistribution,
  getLocationDistribution,
  exportToCSV,
  CRISIS_TYPES,
} from "../lib/volunteerData";

export default function Dashboard() {
  const [volunteers, setVolunteers] = useState(() => generateVolunteers());
  const [selectedCrisis, setSelectedCrisis] = useState("all");
  const [showDeploySuccess, setShowDeploySuccess] = useState(false);

  const filteredVolunteers = useMemo(
    () => filterVolunteers(volunteers, selectedCrisis),
    [volunteers, selectedCrisis]
  );

  const metrics = useMemo(() => getMetrics(filteredVolunteers), [filteredVolunteers]);
  const skillData = useMemo(() => getSkillDistribution(filteredVolunteers), [filteredVolunteers]);
  const locationData = useMemo(() => getLocationDistribution(filteredVolunteers), [filteredVolunteers]);

  const selectedCrisisObj = CRISIS_TYPES.find(c => c.value === selectedCrisis);
  const criticalSkills = selectedCrisisObj?.skills || [];

  const handleToggleDeploy = useCallback((id) => {
    setVolunteers(prev =>
      prev.map(v => v.id === id ? { ...v, deployed: !v.deployed } : v)
    );
  }, []);

  const handleDeploy = useCallback(() => {
    const availableTodeploy = filteredVolunteers.filter(v => v.status === "Available" && !v.deployed);
    if (availableTodeploy.length === 0) {
      toast.error("No available volunteers to deploy for this mission");
      return;
    }
    setVolunteers(prev =>
      prev.map(v => {
        if (availableTodeploy.find(a => a.id === v.id)) {
          return { ...v, deployed: true };
        }
        return v;
      })
    );
    setShowDeploySuccess(true);
  }, [filteredVolunteers]);

  const handleExport = useCallback(() => {
    exportToCSV(filteredVolunteers);
    toast.success("Report downloaded successfully");
  }, [filteredVolunteers]);

  const deployedVolunteers = filteredVolunteers.filter(v => v.deployed);
  const deployedHours = deployedVolunteers.reduce((s, v) => s + v.hours_pledged, 0);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          selectedCrisis={selectedCrisis}
          onCrisisChange={setSelectedCrisis}
          onDeploy={handleDeploy}
          onExport={handleExport}
          deployedCount={metrics.deployed}
        />
      </div>

      {/* Mobile Sidebar */}
      <MobileSidebar
        selectedCrisis={selectedCrisis}
        onCrisisChange={setSelectedCrisis}
        onDeploy={handleDeploy}
        onExport={handleExport}
        deployedCount={metrics.deployed}
      />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              {selectedCrisisObj && (
                <span className="text-2xl">{selectedCrisisObj.icon}</span>
              )}
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {selectedCrisisObj?.value === "all"
                  ? "Command Center"
                  : `${selectedCrisisObj?.label} — Strike Team`}
              </h1>
            </div>
            <p className="text-muted-foreground text-sm">
              Real-time volunteer coordination and deployment dashboard
            </p>
          </motion.div>

          {/* Metric Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <MetricCard
              icon="👥"
              label="Total Volunteers"
              value={metrics.total}
              subtitle="in current filter"
              color="primary"
              delay={0}
            />
            <MetricCard
              icon="✅"
              label="Available"
              value={metrics.available}
              subtitle="ready to deploy"
              color="secondary"
              delay={0.1}
            />
            <MetricCard
              icon="🚀"
              label="Deployed"
              value={metrics.deployed}
              subtitle="in the field"
              color="purple"
              delay={0.2}
            />
            <MetricCard
              icon="💡"
              label="Est. People Helped"
              value={metrics.estimatedImpact}
              subtitle={`${metrics.totalHours} total hours × 5`}
              color="accent"
              delay={0.3}
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <SkillsPieChart data={skillData} />
            <LocationBarChart data={locationData} />
          </div>

          {/* Volunteer Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold text-foreground">Volunteer Roster</h2>
                <p className="text-xs text-muted-foreground">
                  {criticalSkills.length > 0
                    ? `Critical skills highlighted: ${criticalSkills.join(", ")}`
                    : "Showing all volunteers"}
                </p>
              </div>
              <div className="text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-full font-medium">
                {filteredVolunteers.length} volunteer{filteredVolunteers.length !== 1 ? "s" : ""}
              </div>
            </div>
            <VolunteerTable
              volunteers={filteredVolunteers}
              onToggleDeploy={handleToggleDeploy}
              criticalSkills={criticalSkills}
            />
          </motion.div>
        </div>
      </main>

      {/* Deploy Success Modal */}
      <DeploySuccess
        show={showDeploySuccess}
        onClose={() => setShowDeploySuccess(false)}
        deployedCount={deployedVolunteers.length || filteredVolunteers.filter(v => v.status === "Available").length}
        totalHours={deployedHours || filteredVolunteers.filter(v => v.status === "Available").reduce((s, v) => s + v.hours_pledged, 0)}
        estimatedImpact={(deployedHours || filteredVolunteers.filter(v => v.status === "Available").reduce((s, v) => s + v.hours_pledged, 0)) * 5}
      />
    </div>
  );
}