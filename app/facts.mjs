const phone = "8124302848";
export const business = Object.freeze({
  name: "Sri Vishnu Repair & Service",
  base: "Sembakkam",
  region: "South Chennai",
  phone,
  alternatePhone: "7094102848",
  email: "info@srivishnuwasherpro.in",
  street: "Ground Floor, 23, Ponniamman Koil Street, Chinmaya Colony, Rajakilpakkam",
  city: "Chennai",
  postalCode: "600073",
  majorLabour: "800–3,000+",
  timezone: "Asia/Kolkata",
  hours: { open: 9, close: 19 },
  inspectionFee: 199,
  warrantyYears: 1,
  whatsapp: `https://wa.me/91${phone}`,
});

export const serviceAreas = Object.freeze("Tambaram East,Tambaram West,Sembakkam,Selaiyur,Chromepet,Medavakkam,Velachery,Pallikaranai,Camp Road,Chitlapakkam,Madipakkam,Adambakkam,Nanganallur,Kovilambakkam,Nanmangalam,Perumbakkam,Urapakkam,Guduvanchery,OMR,ECR".split(","));
export const services = Object.freeze([
  "Doorstep Inspection & Diagnosis",
  "Minor Breakdown Repairs",
  "Major Drum, Gearbox & PCB Work",
  "Hard-Water Descaling & Drum Wash",
  "Full Deep-Clean (Jet Wash)",
  "Installation & Rat-Mesh Guard",
]);

export const visitWindows = [
  { value: "09:00-12:00", start: 9, en: "9:00 AM–12:00 PM", ta: "காலை 9:00–மதியம் 12:00" },
  { value: "12:00-15:00", start: 12, en: "12:00 PM–3:00 PM", ta: "மதியம் 12:00–3:00" },
  { value: "15:00-17:00", start: 15, en: "3:00 PM–5:00 PM", ta: "மாலை 3:00–5:00" },
  { value: "17:00-19:00", start: 17, en: "5:00 PM–7:00 PM", ta: "மாலை 5:00–7:00" },
];
