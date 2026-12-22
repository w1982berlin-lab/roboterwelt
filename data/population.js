// Wo Menschen leben – Bevölkerungsdaten (gerundet, "ca.")
// Megastädte: UN DESA, World Urbanization Prospects 2025 (Agglomerationen, Mio. Einwohner)
// Kontinente: UN World Population Prospects 2024, Schätzung für 2025 (Mrd.)
window.MEGACITIES = [
  { stadt: "Jakarta",    land: "Indonesien",  lat: -6.21, lon: 106.85, mio: 41.9 },
  { stadt: "Dhaka",      land: "Bangladesch", lat: 23.81, lon: 90.41,  mio: 36.6 },
  { stadt: "Tokio",      land: "Japan",       lat: 35.68, lon: 139.69, mio: 33.4 },
  { stadt: "Neu-Delhi",  land: "Indien",      lat: 28.61, lon: 77.21,  mio: 30.2 },
  { stadt: "Shanghai",   land: "China",       lat: 31.23, lon: 121.47, mio: 29.6 },
  { stadt: "Guangzhou",  land: "China",       lat: 23.13, lon: 113.26, mio: 27.6 },
  { stadt: "Kairo",      land: "Ägypten",     lat: 30.04, lon: 31.24,  mio: 25.6 },
  { stadt: "Manila",     land: "Philippinen", lat: 14.60, lon: 120.98, mio: 24.7 },
  { stadt: "Kalkutta",   land: "Indien",      lat: 22.57, lon: 88.36,  mio: 22.5 },
  { stadt: "Seoul",      land: "Südkorea",    lat: 37.57, lon: 126.98, mio: 22.5 }
];

window.CONTINENTS = [
  { name: "Asien",         mrd: 4.84, lat: 34,  lon: 100 },
  { name: "Afrika",        mrd: 1.55, lat: 2,   lon: 21 },
  { name: "Europa",        mrd: 0.74, lat: 50,  lon: 15 },
  { name: "Lateinamerika", mrd: 0.67, lat: -12, lon: -60 },
  { name: "Nordamerika",   mrd: 0.38, lat: 45,  lon: -100 },
  { name: "Ozeanien",      mrd: 0.05, lat: -25, lon: 135 }
];

// Grobe Zuordnung Land -> Kontinent (für "Roboter-Hersteller nach Kontinent")
window.COUNTRY_CONTINENT = {
  "USA": "Nordamerika", "Kanada": "Nordamerika", "Mexiko": "Lateinamerika", "Brasilien": "Lateinamerika",
  "China": "Asien", "Japan": "Asien", "Südkorea": "Asien", "Taiwan": "Asien", "Indien": "Asien",
  "Singapur": "Asien", "Israel": "Asien", "Vereinigte Arabische Emirate": "Asien", "Hongkong": "Asien",
  "Deutschland": "Europa", "Schweiz": "Europa", "Norwegen": "Europa", "Dänemark": "Europa",
  "Großbritannien": "Europa", "Vereinigtes Königreich": "Europa", "Frankreich": "Europa", "Italien": "Europa",
  "Spanien": "Europa", "Schweden": "Europa", "Niederlande": "Europa", "Österreich": "Europa", "Polen": "Europa",
  "Australien": "Ozeanien", "Neuseeland": "Ozeanien", "Südafrika": "Afrika", "Ägypten": "Afrika"
};
