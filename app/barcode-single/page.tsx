'use client';

import { useState, useRef } from 'react';
import Barcode from 'react-barcode';
import html2canvas from 'html2canvas';
import Link from 'next/link';

export default function SingleBarcodePage() {
  const [inputValue, setInputValue] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const barcodeRef = useRef<HTMLDivElement>(null);

  const downloadImage = async () => {
    if (!barcodeRef.current || !inputValue) return;
    
    setIsGenerating(true);
    
    try {
      const canvas = await html2canvas(barcodeRef.current, {
        scale: 1,
        backgroundColor: '#ffffff',
        width: 192,
        height: 192
      });
      
      const link = document.createElement('a');
      link.download = `barcode-${inputValue}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Error generating image:', error);
      alert('Error generating image. Please try again.');
    } finally {
      setIsGenerating(false);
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

      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-lg font-medium mb-4">Generate Barcode</h2>
          <div className="space-y-4">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter number or text"
            />
            <button
              onClick={downloadImage}
              disabled={isGenerating || !inputValue}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
            >
              {isGenerating ? 'Generating...' : 'Download as Image (2x2 inch)'}
            </button>
          </div>
        </div>

        {inputValue && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-medium mb-4">Preview</h3>
            <div 
              ref={barcodeRef}
              className="flex items-center justify-center bg-white border border-gray-300"
              style={{ width: '192px', height: '192px' }}
            >
              <Barcode
                value={inputValue}
                width={1.6}
                height={60}
                fontSize={12}
                margin={5}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
