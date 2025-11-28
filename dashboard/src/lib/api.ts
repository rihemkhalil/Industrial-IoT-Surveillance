export interface SensorData {
  LPG: string;
  CO: string;
  SMOKE: string;
}

export interface ParsedSensorData {
  lpg: {
    value: number;
    unit: string;
  };
  co: {
    value: number;
    unit: string;
  };
  smoke: {
    value: number;
    unit: string;
  };
}

// Update the API URL to use a proxy or relative path
const API_URL = "/api/data"; // Using a proxy endpoint

export async function fetchSensorData(oldData: any): Promise<SensorData> {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch sensor data:", error);
    // Return mock data for development if the API is not available
    return (
      oldData || {
        LPG: " 0.1.428265 ppm",
        CO: " 0.2.939941 ppm",
        SMOKE: " 0.2.990952 ppm",
      }
    );
  }
}

export function parseSensorData(data: SensorData): ParsedSensorData {
  // Extract numeric values and units from the string format
  const parseLpg = parseValueAndUnit(data.LPG);
  const parseCo = parseValueAndUnit(data.CO);
  const parseSmoke = parseValueAndUnit(data.SMOKE);

  return {
    lpg: parseLpg,
    co: parseCo,
    smoke: parseSmoke,
  };
}

function parseValueAndUnit(valueString: string): {
  value: number;
  unit: string;
} {
  // Extract numeric value and unit from string like " 28.428265 ppm"
  const matches = valueString.trim().match(/^([\d.]+)\s*(.+)$/);

  if (matches && matches.length === 3) {
    return {
      value: parseFloat(matches[1]),
      unit: matches[2],
    };
  }

  return { value: 0, unit: "unknown" };
}

// Helper function to determine color based on gas concentration
export function getAirQualityColor(type: string, value: number): string {
  // Thresholds based on common air quality standards (simplified)
  switch (type.toLowerCase()) {
    case "lpg":
      if (value < 10) return "bg-iot-safe";
      if (value < 50) return "bg-iot-caution";
      return "bg-iot-warning";
    case "co":
      if (value < 50) return "bg-iot-safe";
      if (value < 200) return "bg-iot-caution";
      return "bg-iot-warning";
    case "smoke":
      if (value < 50) return "bg-iot-safe";
      if (value < 100) return "bg-iot-caution";
      return "bg-iot-warning";
    default:
      return "bg-iot-blue";
  }
}

// Helper function to determine air quality status
export function getAirQualityStatus(type: string, value: number): string {
  switch (type.toLowerCase()) {
    case "lpg":
      if (value < 10) return "Good";
      if (value < 50) return "Moderate";
      return "Poor";
    case "co":
      if (value < 50) return "Good";
      if (value < 200) return "Moderate";
      return "Poor";
    case "smoke":
      if (value < 50) return "Good";
      if (value < 100) return "Moderate";
      return "Poor";
    default:
      return "Unknown";
  }
}
