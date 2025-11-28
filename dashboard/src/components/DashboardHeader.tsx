import { Gauge, Video } from "lucide-react";
import React, { useState } from "react";
import CameraModal from "./CameraModal";
import { Button } from "./ui/button";

interface DashboardHeaderProps {
  lastUpdated: string | null;
}
const DashboardHeader: React.FC<DashboardHeaderProps> = ({ lastUpdated }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-iot-blue flex items-center justify-center text-white">
          <Gauge size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-iot-dark">
            Surveillance Robot Monitor
          </h1>
          <p className="text-gray-500">Sensor Dashboard</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          onClick={() => {
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2"
        >
          <Video size={16} />
          View Camera
        </Button>
        <div className="bg-gray-100 p-2 rounded-lg flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-sm text-gray-600">
            {lastUpdated
              ? `Last updated: ${lastUpdated}`
              : "Connecting to sensors..."}
          </span>
        </div>
      </div>

      {isModalOpen && (
        <CameraModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default DashboardHeader;
