'use client';

import { useEffect } from 'react';
import { useFormBuilder } from '@/hooks/useFormBuilder';
import PreviewPage from '@/components/PreviewPage';
import Link from 'next/link';

interface PreviewPageProps {
  params: { id: string };
}

export default function Preview({ params }: PreviewPageProps) {
  const { setCurrentForm, currentForm } = useFormBuilder();

  useEffect(() => {
    setCurrentForm(params.id);
  }, [params.id, setCurrentForm]);

  if (!currentForm) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Form not found</h2>
          <Link
            href="/"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Forms
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                href="/"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                ← Back to Forms
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <h1 className="text-lg font-medium text-gray-900">
                Preview: {currentForm.title}
              </h1>
            </div>
            <div className="flex space-x-3">
              <Link
                href={`/form/${params.id}/edit`}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Edit Form
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Preview */}
      <PreviewPage formId={params.id} />
    </div>
  );
}