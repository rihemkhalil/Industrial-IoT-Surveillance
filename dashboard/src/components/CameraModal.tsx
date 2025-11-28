import React, { useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";

interface CameraModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CAMERA_SOURCE = "http://192.168.100.168:81/stream";

const CameraModal: React.FC<CameraModalProps> = ({ isOpen, onClose }) => {
  const [cameraSource, setCameraSource] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgKey, setImgKey] = useState(0);

  useEffect(() => {
    if (isOpen) {
      const streamUrl = `${CAMERA_SOURCE}?ts=${uuidv4()}`;
      setCameraSource(streamUrl);
      setImgKey((prev) => prev + 1);
    } else {
      // Kill the image element to release the stream
      if (imgRef.current) {
        imgRef.current.src = ""; // Stop the stream
        imgRef.current.remove(); // Remove it from the DOM
        imgRef.current = null;
      }
      setCameraSource(null);
    }
  }, [isOpen]);

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white p-6 rounded-lg w-[95vw] h-[95vh] max-w-[1200px] max-h-[800px]"
        onClick={(e) => e.stopPropagation()}
      >
        {cameraSource && (
          <img
            key={imgKey}
            ref={imgRef}
            crossOrigin="anonymous"
            src={cameraSource}
            className="w-full h-full object-contain"
          />
        )}
      </div>
    </div>
  );
};

export default CameraModal;
