const FIRST_NAMES = [
  "Aisha", "Carlos", "Priya", "Marcus", "Fatima", "James", "Yuki", "Omar",
  "Sofia", "David", "Mei", "Alejandro", "Nadia", "Samuel", "Leila", "Chen",
  "Isabel", "Kwame", "Elena", "Raj"
];

const LAST_NAMES = [
  "Rahman", "Morales", "Sharma", "Johnson", "Al-Rashid", "Okafor", "Tanaka",
  "Hassan", "Rodriguez", "Kim", "Zhang", "Fernandez", "Petrov", "Osei",
  "Khoury", "Wei", "Gutierrez", "Asante", "Popov", "Patel"
];

const SKILLS = ["Medical", "Driving", "Logistics", "Teaching", "Cooking", "Swimming", "First Aid", "Communication"];
const LOCATIONS = ["North", "South", "East", "West"];
const STATUSES = ["Available", "Busy"];

function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateVolunteers() {
  const volunteers = [];
  for (let i = 0; i < 20; i++) {
    volunteers.push({
      id: i + 1,
      name: `${FIRST_NAMES[i]} ${LAST_NAMES[i]}`,
      primary_skill: randomChoice(SKILLS),
      location: randomChoice(LOCATIONS),
      status: Math.random() > 0.25 ? "Available" : "Busy",
      hours_pledged: randomInt(2, 40),
      deployed: false,
    });
  }
  return volunteers;
}

export const CRISIS_TYPES = [
  { value: "all", label: "All Volunteers", icon: "👥", skills: [] },
  { value: "flood", label: "Flood Relief", icon: "🌊", skills: ["Swimming", "Driving", "Logistics"] },
  { value: "medical", label: "Medical Emergency", icon: "🏥", skills: ["Medical", "First Aid"] },
  { value: "food", label: "Food Drive", icon: "🍲", skills: ["Cooking", "Logistics", "Driving"] },
  { value: "education", label: "Education Support", icon: "📚", skills: ["Teaching", "Communication"] },
];

export function filterVolunteers(volunteers, crisisType) {
  const crisis = CRISIS_TYPES.find(c => c.value === crisisType);
  if (!crisis || crisis.skills.length === 0) return volunteers;
  return volunteers.filter(v => crisis.skills.includes(v.primary_skill));
}

export function getMetrics(volunteers) {
  const total = volunteers.length;
  const available = volunteers.filter(v => v.status === "Available" && !v.deployed).length;
  const deployed = volunteers.filter(v => v.deployed).length;
  const totalHours = volunteers.reduce((sum, v) => sum + v.hours_pledged, 0);
  const estimatedImpact = totalHours * 5;
  return { total, available, deployed, totalHours, estimatedImpact };
}

export function getSkillDistribution(volunteers) {
  const dist = {};
  volunteers.forEach(v => {
    dist[v.primary_skill] = (dist[v.primary_skill] || 0) + 1;
  });
  return Object.entries(dist).map(([name, value]) => ({ name, value }));
}

export function getLocationDistribution(volunteers) {
  const dist = {};
  volunteers.forEach(v => {
    dist[v.location] = (dist[v.location] || 0) + 1;
  });
  return Object.entries(dist).map(([name, value]) => ({ name, value }));
}

export function exportToCSV(volunteers) {
  const headers = ["ID", "Name", "Primary Skill", "Location", "Status", "Hours Pledged", "Deployed"];
  const rows = volunteers.map(v => [
    v.id, v.name, v.primary_skill, v.location, v.status, v.hours_pledged, v.deployed ? "Yes" : "No"
  ]);
  const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "civicpulse_volunteers.csv";
  a.click();
  URL.revokeObjectURL(url);
}