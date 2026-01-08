// ===============================
// Helper: calculate average safely
// ===============================
const calculateAverage = (min, max) => {
  if (min === null || max === null || min === undefined || max === undefined) {
    return null;
  }
  return (min + max) / 2;
};

// ===============================
// Main WQI calculator
// ===============================
const calculateWQI = (station) => {
  if (!station) return 0;

  const params = [
    calculateAverage(
      station.dissolved_oxygen_min,
      station.dissolved_oxygen_max
    ),
    calculateAverage(
      station.ph_min,
      station.ph_max
    ),
    calculateAverage(
      station.bod_min,
      station.bod_max
    ),
    calculateAverage(
      station.nitrate_min,
      station.nitrate_max
    ),
    calculateAverage(
      station.fecal_coliform_min,
      station.fecal_coliform_max
    )
  ]
  // ✅ FIX: only remove nulls, NOT valid numbers
  .filter(value => value !== null);

  // ✅ FIX: allow partial data instead of returning null
  if (params.length === 0) return 0;

  const sum = params.reduce((a, b) => a + b, 0);
  const wqi = Math.round(sum / params.length);

  return wqi;
};

// ===============================
// WQI category classifier
// ===============================
const getCategory = (wqi) => {
  if (wqi === null || wqi === undefined || Number.isNaN(wqi)) {
    return "Unknown";
  }

  if (wqi <= 50) return "Excellent";
  if (wqi <= 100) return "Good";
  if (wqi <= 200) return "Poor";
  return "Very Poor";
};

module.exports = {
  calculateWQI,
  getCategory,
  calculateAverage
};
