'use client';

import { useState, useRef } from 'react';
import Barcode from 'react-barcode';
import html2canvas from 'html2canvas';
import Link from 'next/link';

export default function SingleBarcodePage() {
  const [codes, setCodes] = useState<string[]>(Array(10).fill(''));
  const [isGenerating, setIsGenerating] = useState<number | null>(null);
  const barcodeRefs = useRef<(HTMLDivElement | null)[]>([]);

  const updateCode = (index: number, value: string) => {
    const newCodes = [...codes];
    newCodes[index] = value;
    setCodes(newCodes);
  };

  const downloadImage = async (index: number) => {
    const ref = barcodeRefs.current[index];
    const code = codes[index];
    if (!ref || !code) return;
    
    setIsGenerating(index);
    
    try {
      const canvas = await html2canvas(ref, {
        scale: 1,
        backgroundColor: '#ffffff',
        width: 192,
        height: 192
      });
      
      const link = document.createElement('a');
      link.download = `barcode-${code}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Error generating image:', error);
      alert('Error generating image. Please try again.');
    } finally {
      setIsGenerating(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                ← Back
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <h1 className="text-xl font-semibold text-gray-900">
                Single Barcode Generator
              </h1>
            </div>
            <Link
              href="/barcode"
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Bulk Barcodes
            </Link>
          </div>
        </div>
      </div>


      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-lg font-medium mb-4">Generate Barcodes (Up to 10)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {codes.map((code, index) => (
              <div key={index} className="space-y-3">
                <label className="text-sm font-medium text-gray-700">Code {index + 1}</label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => updateCode(index, e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder={`Enter code ${index + 1}`}
                />
                {code && (
                  <div className="space-y-3">
                    <div 
                      ref={(el) => { barcodeRefs.current[index] = el; }}
                      className="flex items-center justify-center bg-white border border-gray-300"
                      style={{ width: '192px', height: '192px' }}
                    >
                      <Barcode
                        value={code}
                        width={1}
                        height={60}
                        fontSize={12}
                        margin={5}
                      />
                    </div>
                    <button
                      onClick={() => downloadImage(index)}
                      disabled={isGenerating === index}
                      className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors text-sm"
                    >
                      {isGenerating === index ? 'Downloading...' : 'Download'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
