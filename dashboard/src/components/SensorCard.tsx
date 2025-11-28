import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAirQualityColor, getAirQualityStatus } from "@/lib/api";
import GaugeMeter from "./GaugeMeter";

interface SensorCardProps {
  title: string;
  value: number;
  unit: string;
  type: "lpg" | "co" | "smoke";
  icon?: React.ReactNode;
}

const SensorCard: React.FC<SensorCardProps> = ({
  title,
  value,
  unit,
  type,
  icon,
}) => {
  const color = getAirQualityColor(type, value);
  const status = getAirQualityStatus(type, value);

  // Define max values for each sensor type
  const getMaxValue = () => {
    switch (type) {
      case "lpg":
        return 100;
      case "co":
        return 150;
      case "smoke":
        return 150;
      default:
        return 100;
    }
  };

  return (
    <Card className="overflow-hidden transition-all duration-200 hover:shadow-md">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center justify-between">
          {title}
          <span
            className={`text-xs px-2 py-1 rounded-full ${color.replace(
              "bg-",
              "text-"
            )}`}
          >
            {status}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            {icon && <div className="text-gray-500">{icon}</div>}
            <div className="text-3xl font-bold text-right">
              {value.toFixed(3)}{" "}
              <span className="text-sm font-normal">{unit}</span>
            </div>
          </div>
          <GaugeMeter
            value={value}
            max={getMaxValue()}
            type={type}
            color={color}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default SensorCard;
