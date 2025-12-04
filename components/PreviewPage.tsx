'use client';

import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { updateCurrentResponse, submitResponse, clearCurrentResponse } from '@/store/responsesSlice';
import SectionCard from './SectionCard';
import { useState } from 'react';

interface PreviewPageProps {
  formId: string;
}

export default function PreviewPage({ formId }: PreviewPageProps) {
  const dispatch = useDispatch();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [questionId: string]: string }>({});
  
  const form = useSelector((state: RootState) => 
    state.forms.forms.find(f => f.id === formId)
  );
  const sections = useSelector((state: RootState) => 
    state.questions.sections[formId] || []
  );
  const currentResponse = useSelector((state: RootState) => 
    state.responses.currentResponse
  );

  if (!form) {
    return <div className="text-center py-8">Form not found</div>;
  }

  const validateForm = () => {
    const newErrors: { [questionId: string]: string } = {};
    
    sections.forEach(section => {
      section.questions.forEach(question => {
        if (question.required && !currentResponse[question.id]) {
          newErrors[question.id] = 'This field is required';
        }
      });
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      dispatch(submitResponse({ formId }));
      setIsSubmitted(true);
    }
  };

  const handleInputChange = (questionId: string, value: string | string[] | number | Date) => {
    dispatch(updateCurrentResponse({ questionId, value }));
    // Clear error when user starts typing
    if (errors[questionId]) {
      setErrors(prev => ({ ...prev, [questionId]: '' }));
    }
  };

  const renderQuestionInput = (question: any, sectionId: string) => {
    const hasError = !!errors[question.id];
    const errorClass = hasError ? 'border-red-500' : 'border-gray-300';
    
    switch (question.type) {
      case 'short':
        return (
          <div>
            <input
              type="text"
              value={currentResponse[question.id] as string || ''}
              onChange={(e) => handleInputChange(question.id, e.target.value)}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errorClass}`}
              placeholder="Your answer"
            />
            {hasError && <p className="text-red-500 text-sm mt-1">{errors[question.id]}</p>}
          </div>
        );
      
      case 'paragraph':
        return (
          <div>
            <textarea
              value={currentResponse[question.id] as string || ''}
              onChange={(e) => handleInputChange(question.id, e.target.value)}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errorClass}`}
              rows={4}
              placeholder="Your answer"
            />
            {hasError && <p className="text-red-500 text-sm mt-1">{errors[question.id]}</p>}
          </div>
        );
      
      case 'multiple_choice':
        return (
          <div>
            <div className="space-y-3">
              {question.options?.map((option: string, index: number) => (
                <label key={index} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name={question.id}
                    value={option}
                    checked={currentResponse[question.id] === option}
                    onChange={(e) => handleInputChange(question.id, e.target.value)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-gray-700">{option}</span>
                </label>
              ))}
            </div>
            {hasError && <p className="text-red-500 text-sm mt-1">{errors[question.id]}</p>}
          </div>
        );
      
      case 'checkbox':
        return (
          <div>
            <div className="space-y-3">
              {question.options?.map((option: string, index: number) => (
                <label key={index} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    value={option}
                    checked={(currentResponse[question.id] as string[] || []).includes(option)}
                    onChange={(e) => {
                      const currentValues = currentResponse[question.id] as string[] || [];
                      const newValues = e.target.checked
                        ? [...currentValues, option]
                        : currentValues.filter(v => v !== option);
                      handleInputChange(question.id, newValues);
                    }}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-gray-700">{option}</span>
                </label>
              ))}
            </div>
            {hasError && <p className="text-red-500 text-sm mt-1">{errors[question.id]}</p>}
          </div>
        );
      
      case 'dropdown':
        return (
          <div>
            <select
              value={currentResponse[question.id] as string || ''}
              onChange={(e) => handleInputChange(question.id, e.target.value)}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errorClass}`}
            >
              <option value="">Choose</option>
              {question.options?.map((option: string, index: number) => (
                <option key={index} value={option}>{option}</option>
              ))}
            </select>
            {hasError && <p className="text-red-500 text-sm mt-1">{errors[question.id]}</p>}
          </div>
        );
      
      case 'linear_scale':
        return (
          <div>
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>{question.scale?.minLabel}</span>
                <span>{question.scale?.maxLabel}</span>
              </div>
              <div className="flex justify-between">
                {Array.from({ length: (question.scale?.max || 5) - (question.scale?.min || 1) + 1 }, (_, i) => {
                  const value = i + (question.scale?.min || 1);
                  return (
                    <label key={i} className="flex flex-col items-center cursor-pointer">
                      <input
                        type="radio"
                        name={question.id}
                        value={value}
                        checked={currentResponse[question.id] === value}
                        onChange={(e) => handleInputChange(question.id, parseInt(e.target.value))}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-sm mt-1">{value}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            {hasError && <p className="text-red-500 text-sm mt-1">{errors[question.id]}</p>}
          </div>
        );
      
      case 'date':
        return (
          <div>
            <input
              type="date"
              value={currentResponse[question.id] as string || ''}
              onChange={(e) => handleInputChange(question.id, e.target.value)}
              className={`p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errorClass}`}
            />
            {hasError && <p className="text-red-500 text-sm mt-1">{errors[question.id]}</p>}
          </div>
        );
      
      case 'time':
        return (
          <div>
            <input
              type="time"
              value={currentResponse[question.id] as string || ''}
              onChange={(e) => handleInputChange(question.id, e.target.value)}
              className={`p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errorClass}`}
            />
            {hasError && <p className="text-red-500 text-sm mt-1">{errors[question.id]}</p>}
          </div>
        );
      
      default:
        return null;
    }
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
          <div className="text-green-600 text-6xl mb-4">✓</div>
          <h2 className="text-2xl font-bold text-green-800 mb-2">Response Submitted!</h2>
          <p className="text-green-700">Thank you for your response.</p>
          <button
            onClick={() => {
              setIsSubmitted(false);
              dispatch(clearCurrentResponse());
              setErrors({});
            }}
            className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Submit Another Response
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Form Header */}
      <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-blue-500">
        <h1 className="text-3xl font-bold mb-4">{form.title}</h1>
        {form.description && (
          <p className="text-gray-600 text-lg">{form.description}</p>
        )}
      </div>

      {/* Sections */}
      {sections.map((section) => (
        <div key={section.id} className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-2">{section.title}</h2>
          {section.description && (
            <p className="text-gray-600 mb-6">{section.description}</p>
          )}
          
          <div className="space-y-6">
            {section.questions.map((question) => (
              <div key={question.id} className="space-y-2">
                <label className="block text-lg font-medium text-gray-900">
                  {question.label}
                  {question.required && <span className="text-red-500 ml-1">*</span>}
                </label>
                {renderQuestionInput(question, section.id)}
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Submit Button */}
      <div className="text-center">
        <button
          type="submit"
          className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-colors"
        >
          Submit
        </button>
      </div>
    </form>
  );
}