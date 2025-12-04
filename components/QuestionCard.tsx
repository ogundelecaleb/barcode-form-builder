'use client';

import { Question } from '@/lib/types';
import { useQuestionHandler } from '@/hooks/useQuestionHandler';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface QuestionCardProps {
  question: Question;
  sectionId: string;
  formId: string;
  isPreview?: boolean;
}

export default function QuestionCard({ question, sectionId, formId, isPreview }: QuestionCardProps) {
  const { updateQuestionField, removeQuestion, duplicateQuestion, copyQuestion, addOption, updateOption, removeOption } = useQuestionHandler(formId);
  
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: question.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const questionTypes = [
    { value: 'short', label: 'Short Answer' },
    { value: 'paragraph', label: 'Paragraph' },
    { value: 'multiple_choice', label: 'Multiple Choice' },
    { value: 'checkbox', label: 'Checkboxes' },
    { value: 'dropdown', label: 'Dropdown' },
    { value: 'linear_scale', label: 'Linear Scale' },
    { value: 'date', label: 'Date' },
    { value: 'time', label: 'Time' },
  ];

  const renderQuestionInput = () => {
    if (isPreview) {
      switch (question.type) {
        case 'short':
          return <input type="text" className="w-full p-2 border rounded" placeholder="Your answer" />;
        case 'paragraph':
          return <textarea className="w-full p-2 border rounded" rows={3} placeholder="Your answer" />;
        case 'multiple_choice':
          return (
            <div className="space-y-2">
              {question.options?.map((option, index) => (
                <label key={index} className="flex items-center space-x-2">
                  <input type="radio" name={question.id} value={option} />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          );
        case 'checkbox':
          return (
            <div className="space-y-2">
              {question.options?.map((option, index) => (
                <label key={index} className="flex items-center space-x-2">
                  <input type="checkbox" value={option} />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          );
        case 'dropdown':
          return (
            <select className="w-full p-2 border rounded">
              <option value="">Choose</option>
              {question.options?.map((option, index) => (
                <option key={index} value={option}>{option}</option>
              ))}
            </select>
          );
        case 'linear_scale':
          return (
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>{question.scale?.minLabel}</span>
                <span>{question.scale?.maxLabel}</span>
              </div>
              <div className="flex justify-between">
                {Array.from({ length: (question.scale?.max || 5) - (question.scale?.min || 1) + 1 }, (_, i) => (
                  <label key={i} className="flex flex-col items-center">
                    <input type="radio" name={question.id} value={i + (question.scale?.min || 1)} />
                    <span className="text-sm">{i + (question.scale?.min || 1)}</span>
                  </label>
                ))}
              </div>
            </div>
          );
        case 'date':
          return <input type="date" className="p-2 border rounded" />;
        case 'time':
          return <input type="time" className="p-2 border rounded" />;
        default:
          return null;
      }
    }

    // Edit mode
    switch (question.type) {
      case 'multiple_choice':
      case 'checkbox':
      case 'dropdown':
        return (
          <div className="space-y-2">
            {question.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <input
                  type="text"
                  value={option}
                  onChange={(e) => updateOption(sectionId, question.id, index, e.target.value, question.options || [])}
                  className="flex-1 p-2 border rounded"
                />
                <button
                  onClick={() => removeOption(sectionId, question.id, index, question.options || [])}
                  className="text-red-500 hover:text-red-700"
                >
                  ×
                </button>
              </div>
            ))}
            <button
              onClick={() => addOption(sectionId, question.id, question.options || [])}
              className="text-blue-500 hover:text-blue-700"
            >
              + Add option
            </button>
          </div>
        );
      case 'linear_scale':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">Min Label</label>
                <input
                  type="text"
                  value={question.scale?.minLabel || ''}
                  onChange={(e) => updateQuestionField(sectionId, question.id, {
                    scale: { ...question.scale!, minLabel: e.target.value }
                  })}
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Max Label</label>
                <input
                  type="text"
                  value={question.scale?.maxLabel || ''}
                  onChange={(e) => updateQuestionField(sectionId, question.id, {
                    scale: { ...question.scale!, maxLabel: e.target.value }
                  })}
                  className="w-full p-2 border rounded"
                />
              </div>
            </div>
          </div>
        );
      default:
        return <div className="text-gray-400 italic">Preview will show input field</div>;
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white p-6 rounded-lg shadow-md border"
    >
      {!isPreview && (
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div {...attributes} {...listeners} className="cursor-grab p-1">
              ⋮⋮
            </div>
            <select
              value={question.type}
              onChange={(e) => updateQuestionField(sectionId, question.id, { type: e.target.value as Question['type'] })}
              className="p-2 border rounded"
            >
              {questionTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => copyQuestion(question)}
              className="p-2 text-gray-500 hover:text-gray-700"
              title="Copy"
            >
              📋
            </button>
            <button
              onClick={() => duplicateQuestion(sectionId, question)}
              className="p-2 text-gray-500 hover:text-gray-700"
              title="Duplicate"
            >
              📄
            </button>
            <button
              onClick={() => removeQuestion(sectionId, question.id)}
              className="p-2 text-red-500 hover:text-red-700"
              title="Delete"
            >
              🗑️
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {!isPreview ? (
          <input
            type="text"
            value={question.label}
            onChange={(e) => updateQuestionField(sectionId, question.id, { label: e.target.value })}
            className="w-full text-lg font-medium p-2 border-b border-gray-300 focus:border-blue-500 outline-none"
            placeholder="Question"
          />
        ) : (
          <h3 className="text-lg font-medium">
            {question.label}
            {question.required && <span className="text-red-500 ml-1">*</span>}
          </h3>
        )}

        {renderQuestionInput()}

        {!isPreview && (
          <div className="flex items-center justify-between pt-4 border-t">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={question.required}
                onChange={(e) => updateQuestionField(sectionId, question.id, { required: e.target.checked })}
              />
              <span>Required</span>
            </label>
          </div>
        )}
      </div>
    </div>
  );
}