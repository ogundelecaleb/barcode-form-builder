'use client';

import { useState, useRef } from 'react';
import Barcode from 'react-barcode';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import Link from 'next/link';

export default function BarcodePage() {
  const [inputValue, setInputValue] = useState('MV-SS-0001');
  const [isGenerating, setIsGenerating] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const parseCode = (code: string) => {
    const match = code.match(/^(.+?)(\d+)$/);
    if (!match) return null;
    return {
      prefix: match[1],
      number: parseInt(match[2], 10)
    };
  };

  const generateSequence = (startCode: string, count: number) => {
    const parsed = parseCode(startCode);
    if (!parsed) return [];
    
    const codes = [];
    for (let i = 0; i < count; i++) {
      const num = parsed.number + i;
      const paddedNum = num.toString().padStart(4, '0');
      codes.push(`${parsed.prefix}${paddedNum}`);
    }
    return codes;
  };

  const generatePDF = async () => {
    if (!printRef.current) return;
    
    setIsGenerating(true);
    
    try {
      const canvas = await html2canvas(printRef.current, {
        scale: 1,
        logging: false,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const imgWidth = 190;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
      pdf.save(`barcodes-${inputValue}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const codes = generateSequence(inputValue, 25);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link
                href="/"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                ← Back to Forms
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <h1 className="text-xl font-semibold text-gray-900">
                Barcode Generator
              </h1>
            </div>
            <Link
              href="/barcode-single"
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Single Barcode
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Input Section */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-lg font-medium mb-4">Generate Barcodes</h2>
          <div className="flex space-x-4">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter starting code (e.g., MV-SS-0001)"
            />
            <button
              onClick={generatePDF}
              disabled={isGenerating || !inputValue}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
            >
              {isGenerating ? 'Generating...' : 'Download PDF'}
            </button>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Generates 30 sequential barcodes starting from your input value
          </p>
        </div>

        {/* Preview Section */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-medium mb-4">Preview (30 Barcodes per Sheet)</h3>
          
          <div 
            ref={printRef}
            className="bg-white p-4"
            style={{ width: '800px' }}
          >
            <div className="grid grid-cols-2 gap-3">
              {codes.map((code, index) => (
                <div key={index} className="flex flex-col items-center p-3 border border-gray-300">
                  <Barcode
                    value={code}
                    width={1.2}
                    height={35}
                    fontSize={10}
                    margin={2}
                    background="#ffffff"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="bg-blue-50 p-4 rounded-lg mt-6">
          <h4 className="font-medium text-blue-900 mb-2">Sequence Information</h4>
          <p className="text-blue-800 text-sm">
            Starting from: <strong>{inputValue}</strong><br/>
            Ending at: <strong>{codes[codes.length - 1]}</strong><br/>
            Total barcodes: <strong>30 per sheet</strong>
          </p>
        </div>
      </div>
    </div>
  );
}