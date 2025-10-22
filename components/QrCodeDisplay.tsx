
import React, { useEffect } from 'react';
import { SpinnerIcon, DownloadIcon, QrCodeIcon } from './Icons';

interface QrCodeDisplayProps {
  qrCodeUrl: string | null;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  onDownload: () => void;
}

const QrCodeDisplay: React.FC<QrCodeDisplayProps> = ({
  qrCodeUrl,
  isLoading,
  setIsLoading,
  setError,
  onDownload,
}) => {
  useEffect(() => {
    if (!qrCodeUrl) {
      setIsLoading(false);
      return;
    }

    const img = new Image();
    img.src = qrCodeUrl;
    img.onload = () => {
      setIsLoading(false);
    };
    img.onerror = () => {
      setError('Failed to load QR code image. The API might be down.');
      setIsLoading(false);
    };
  }, [qrCodeUrl, setIsLoading, setError]);

  if (isLoading) {
    return (
      <div className="w-full aspect-square bg-slate-700/50 rounded-lg flex flex-col items-center justify-center text-slate-400">
        <SpinnerIcon className="w-12 h-12 animate-spin" />
        <p className="mt-4 text-lg">Generating...</p>
      </div>
    );
  }

  if (qrCodeUrl) {
    return (
      <div className="space-y-4">
        <div className="p-4 bg-white rounded-lg shadow-inner">
            <img
            src={qrCodeUrl}
            alt="Generated QR Code"
            className="w-full h-full object-contain"
            />
        </div>
        <button
          onClick={onDownload}
          className="w-full flex items-center justify-center gap-2 bg-slate-600 hover:bg-slate-700 text-slate-100 font-bold py-3 px-4 rounded-lg transition duration-200"
        >
          <DownloadIcon className="w-5 h-5" />
          Download PNG
        </button>
      </div>
    );
  }

  return (
    <div className="w-full aspect-square bg-slate-700/50 border-2 border-dashed border-slate-600 rounded-lg flex flex-col items-center justify-center text-slate-500">
      <QrCodeIcon className="w-16 h-16" />
      <p className="mt-4 text-lg">Your QR Code will appear here</p>
    </div>
  );
};

export default QrCodeDisplay;
