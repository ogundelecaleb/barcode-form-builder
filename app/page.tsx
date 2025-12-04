'use client';

import { useFormBuilder } from '@/hooks/useFormBuilder';
import Link from 'next/link';

export default function HomePage() {
  const { forms, createNewForm } = useFormBuilder();

  const handleCreateForm = () => {
    const formId = createNewForm();
    window.location.href = `/form/${formId}/edit`;
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Forms</h1>
        <p className="text-gray-600">Create and manage your forms</p>
      </div>

      {/* Action Buttons */}
      <div className="mb-8 flex space-x-4">
        <button
          onClick={handleCreateForm}
          className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-colors shadow-md"
        >
          + Create New Form
        </button>
        <Link
          href="/barcode"
          className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 focus:ring-4 focus:ring-green-200 transition-colors shadow-md"
        >
          📊 Barcode Generator
        </Link>
      </div>

      {/* Forms Grid */}
      {forms.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {forms.map((form) => (
            <div
              key={form.id}
              className="bg-white rounded-lg shadow-md border hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate">
                  {form.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {form.description || 'No description'}
                </p>
                <div className="flex space-x-2">
                  <Link
                    href={`/form/${form.id}/edit`}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white text-center rounded-md hover:bg-blue-700 transition-colors text-sm"
                  >
                    Edit
                  </Link>
                  <Link
                    href={`/form/${form.id}/preview`}
                    className="flex-1 px-4 py-2 bg-gray-600 text-white text-center rounded-md hover:bg-gray-700 transition-colors text-sm"
                  >
                    Preview
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">📝</div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">No forms yet</h3>
          <p className="text-gray-600 mb-6">Create your first form to get started</p>
          <button
            onClick={handleCreateForm}
            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-colors"
          >
            Create Your First Form
          </button>
        </div>
      )}
    </div>
  );
}