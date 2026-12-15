import { serviceAreas } from "./facts.mjs";

export const machineTypes = ["Front-load", "Top-load", "Semi-automatic", "Washer-dryer"];
export function bookingUrl({ service, machine, area, brand } = {}) {
  const query = new URLSearchParams();
  if (Number.isInteger(service) && service >= 0 && service <= 5) query.set("service", String(service));
  if (machineTypes.includes(machine)) query.set("machine", machine);
  if (serviceAreas.includes(area)) query.set("area", area);
  if (["LG", "Samsung", "IFB", "Bosch", "Siemens", "Whirlpool", "Haier", "Other"].includes(brand)) query.set("brand", brand);
  return `/book/${query.size ? `?${query}` : ""}`;
}

export function bookingPreselection(query) {
  return {
    Service: /^[0-5]$/.test(query.get("service") || "") ? query.get("service") : "",
    Machine: machineTypes.includes(query.get("machine")) ? query.get("machine") : "",
    Area: serviceAreas.includes(query.get("area")) ? query.get("area") : "",
    Brand: ["LG", "Samsung", "IFB", "Bosch", "Siemens", "Whirlpool", "Haier", "Other"].includes(query.get("brand")) ? query.get("brand") : "",
  };
}
