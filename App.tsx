
import React, { useState, useCallback } from 'react';
import { QrCodeIcon, DownloadIcon, AlertTriangleIcon } from './components/Icons';
import QrCodeDisplay from './components/QrCodeDisplay';

const App: React.FC = () => {
  const [inputValue, setInputValue] = useState<string>('https://gemini.google.com/');
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedValue, setSubmittedValue] = useState<string>('');

  const handleGenerateQrCode = useCallback(() => {
    if (!inputValue.trim()) {
      setError('Please enter some text or a URL.');
      setQrCodeUrl(null);
      return;
    }
    setError(null);
    setIsLoading(true);
    setQrCodeUrl(null); // Clear previous QR code
    setSubmittedValue(inputValue);
    // The image will be loaded by the QrCodeDisplay component, which handles loading state
    const encodedValue = encodeURIComponent(inputValue);
    const apiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=512x512&data=${encodedValue}&format=png`;
    setQrCodeUrl(apiUrl);
  }, [inputValue]);

  const handleDownload = useCallback(async () => {
    if (!qrCodeUrl) return;
    try {
      const response = await fetch(qrCodeUrl);
      const blob = await response.blob();
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      const filename = submittedValue.length > 20 
        ? submittedValue.substring(0, 20).replace(/[^a-z0-9]/gi, '_').toLowerCase() 
        : 'qrcode';
      link.download = `${filename}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Failed to download QR code', err);
      setError('Could not download the QR code. Please try again.');
    }
  }, [qrCodeUrl, submittedValue]);

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-2xl shadow-cyan-500/10 p-8 space-y-6">
        <div className="text-center">
          <div className="flex justify-center items-center gap-3">
            <QrCodeIcon className="w-8 h-8 text-cyan-400" />
            <h1 className="text-3xl font-bold text-slate-100">QR Code Generator</h1>
          </div>
          <p className="text-slate-400 mt-2">Instantly create QR codes from text or URLs.</p>
        </div>

        <div className="space-y-4">
          <div className="flex flex-col">
            <label htmlFor="qr-input" className="mb-2 text-sm font-medium text-slate-300">
              Enter URL or Text
            </label>
            <textarea
              id="qr-input"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="e.g., https://www.example.com"
              className="w-full p-3 bg-slate-700 border-2 border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200 text-slate-100 resize-none"
              rows={3}
            />
          </div>
          <button
            onClick={handleGenerateQrCode}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg transition duration-200 disabled:bg-slate-600 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Generating...' : 'Generate QR Code'}
          </button>
        </div>

        {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg flex items-center gap-3">
                <AlertTriangleIcon className="w-5 h-5"/>
                <span>{error}</span>
            </div>
        )}

        <div className="mt-6">
          <QrCodeDisplay
            qrCodeUrl={qrCodeUrl}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
            setError={setError}
            onDownload={handleDownload}
          />
        </div>
      </div>
      <footer className="text-center mt-8 text-slate-500 text-sm">
        <p>Powered by a public QR code API. No AI tokens consumed.</p>
      </footer>
    </div>
  );
};

export default App;
