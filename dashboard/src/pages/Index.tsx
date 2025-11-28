import React, { useState, useEffect } from "react";
import {
  fetchSensorData,
  parseSensorData,
  type ParsedSensorData,
} from "@/lib/api";
import SensorCard from "@/components/SensorCard";
import DashboardHeader from "@/components/DashboardHeader";
import { Cloud, AlertTriangle, Thermometer } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { DialogTrigger } from "@/components/ui/dialog";

const Index = () => {
  const [sensorData, setSensorData] = useState<ParsedSensorData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [dataHistory, setDataHistory] = useState<ParsedSensorData[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await fetchSensorData(sensorData);
        const parsedData = parseSensorData(data);

        setSensorData(parsedData);
        setError(null);

        // Update data history
        setDataHistory((prev) => {
          const newHistory = [parsedData, ...prev];
          // Keep only last 30 entries
          return newHistory.slice(0, 30);
        });

        const now = new Date();
        setLastUpdated(now.toLocaleTimeString());
      } catch (err) {
        console.error("Error fetching sensor data:", err);
        setError("Failed to fetch sensor data. Check console for details.");
        toast({
          title: "Connection Error",
          description: "Could not connect to sensor. Will retry...",
          variant: "destructive",
          duration: 2000,
        });
      } finally {
        setLoading(false);
      }
    };

    // Initial fetch
    fetchData();

    // Set up interval for periodic data refresh (every 5 seconds)
    const intervalId = setInterval(fetchData, 2000);

    // Clean up on component unmount
    return () => clearInterval(intervalId);
  }, [toast]);

  return (
    <div className="min-h-screen bg-iot-light font-sans">
      <div className="container mx-auto py-8 px-4">
        <DashboardHeader lastUpdated={lastUpdated} />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-6 flex items-center gap-2">
            <AlertTriangle size={20} />
            <p>{error}</p>
          </div>
        )}

        {loading && !sensorData && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-44 bg-white/50 animate-pulse rounded-xl"
              ></div>
            ))}
          </div>
        )}

        {sensorData && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
            <SensorCard
              title="LPG Gas"
              value={sensorData.lpg.value}
              unit={sensorData.lpg.unit}
              type="lpg"
              icon={<Cloud size={24} />}
            />

            <SensorCard
              title="Carbon Monoxide"
              value={sensorData.co.value}
              unit={sensorData.co.unit}
              type="co"
              icon={<AlertTriangle size={24} />}
            />

            <SensorCard
              title="Smoke"
              value={sensorData.smoke.value}
              unit={sensorData.smoke.unit}
              type="smoke"
              icon={<Thermometer size={24} />}
            />
          </div>
        )}

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="mt-6">
              View Sensor History
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Sensor Data History</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 max-h-[80vh] overflow-y-auto">
              {dataHistory.map((data, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <h3 className="font-semibold">LPG</h3>
                      <p>
                        {data.lpg.value} {data.lpg.unit}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold">CO</h3>
                      <p>
                        {data.co.value} {data.co.unit}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold">Smoke</h3>
                      <p>
                        {data.smoke.value} {data.smoke.unit}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Recorded at: {new Date().toLocaleTimeString()}
                  </p>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        <div className="mt-12 bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-xl font-semibold mb-4 text-iot-dark">
            About This Dashboard
          </h2>
          <p className="text-gray-600 mb-4">
            This dashboard displays real-time air quality data from an ESP32
            device. The sensors monitor Liquefied Petroleum Gas (LPG), Carbon
            Monoxide (CO), and smoke levels in parts per million (ppm).
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <div className="p-4 rounded-lg bg-green-50 border border-green-100">
              <h3 className="font-medium text-green-800">Good Air Quality</h3>
              <p className="text-sm text-green-600">
                All levels within safe thresholds
              </p>
            </div>
            <div className="p-4 rounded-lg bg-yellow-50 border border-yellow-100">
              <h3 className="font-medium text-yellow-800">
                Moderate Air Quality
              </h3>
              <p className="text-sm text-yellow-600">
                One or more gases at moderate levels
              </p>
            </div>
            <div className="p-4 rounded-lg bg-red-50 border border-red-100">
              <h3 className="font-medium text-red-800">Poor Air Quality</h3>
              <p className="text-sm text-red-600">
                One or more gases exceeding safe levels
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
