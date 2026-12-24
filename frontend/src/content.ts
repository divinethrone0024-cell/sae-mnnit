// Draft text: confirm every line with your club before publishing.
export const email = "saeclub@mnnit.ac.in";
export const departments = [
  ["Vehicle dynamics", "Suspension, steering and tyre behaviour."],
  ["Chassis", "Frame design, analysis and welding."],
  ["Powertrain", "Motor or engine, transmission and cooling."],
  ["Aerodynamics", "Wings, bodywork and flow simulation."],
  ["Electronics", "Wiring, sensors, data and safety circuits."],
  ["Manufacturing", "Cutting, welding, machining and assembly."],
];
export const timeline = [
  ["Design", "Set targets, model in CAD, review."],
  ["Analyse", "Simulate loads, airflow and handling."],
  ["Fabricate", "Cut, weld, machine and assemble."],
  ["Test", "Drive, measure, break, improve."],
  ["Compete", "Inspection, static events and the track."],
];
// Replace with your real cars. Nothing here is invented history.
// SAMPLE content below: replace all of it with real details.
export const cars = [["Sample car A", "2022", "230 kg"], ["Sample car B", "2023", "215 kg"], ["Sample car C", "2024", "205 kg"], ["Sample current car", "2025", "195 kg"]].map(([name, year, weight]) => ({
  name,
  facts: [["Year (sample)", year], ["Weight (sample)", weight], ["Power (sample)", "Add real figure"], ["Competition result", "Add real result"]],
}));
// Which part of the drawing lights up for each department
export const partFor: Record<string, string> = {
  "Vehicle dynamics": "Suspension", Chassis: "Chassis", Powertrain: "Powertrain",
  Aerodynamics: "Aerodynamics", Electronics: "Electronics", Manufacturing: "Chassis",
};
// Add real entries here. Put photos in /public and set image, e.g. "/gallery/weld.jpg".
export const projects = ["Data logger", "Lightweight upright", "Aero study"];
export const team = ["Captain: Sample Name", "Chassis: Sample Name", "Powertrain: Sample Name", "Electronics: Sample Name"];
export const sponsors = ["Sample Partner A", "Sample Partner B", "Sample Partner C"];
export const gallery: { title: string; image?: string }[] = ["Manufacturing", "Testing", "Competition", "Workshop", "Team"].map((title) => ({ title }));
