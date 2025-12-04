'use client';

import { Section, Question } from '@/lib/types';
import { useQuestionHandler } from '@/hooks/useQuestionHandler';
import { useFormBuilder } from '@/hooks/useFormBuilder';
import { useDispatch } from 'react-redux';
import { updateSection, deleteSection, reorderQuestions } from '@/store/questionsSlice';
import QuestionCard from './QuestionCard';
import { useSortable, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { DndContext, closestCenter, DragEndEvent } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

interface SectionCardProps {
  section: Section;
  formId: string;
  isPreview?: boolean;
}

export default function SectionCard({ section, formId, isPreview }: SectionCardProps) {
  const dispatch = useDispatch();
  const { addNewQuestion } = useFormBuilder();
  const { copySection, pasteQuestion } = useQuestionHandler(formId);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = section.questions.findIndex(q => q.id === active.id);
    const newIndex = section.questions.findIndex(q => q.id === over.id);

    const newQuestions = [...section.questions];
    const [reorderedItem] = newQuestions.splice(oldIndex, 1);
    newQuestions.splice(newIndex, 0, reorderedItem);

    dispatch(reorderQuestions({ formId, sectionId: section.id, questions: newQuestions }));
  };

  const questionTypes = [
    { value: 'short', label: 'Short Answer', icon: '📝' },
    { value: 'paragraph', label: 'Paragraph', icon: '📄' },
    { value: 'multiple_choice', label: 'Multiple Choice', icon: '⚪' },
    { value: 'checkbox', label: 'Checkboxes', icon: '☑️' },
    { value: 'dropdown', label: 'Dropdown', icon: '📋' },
    { value: 'linear_scale', label: 'Linear Scale', icon: '📊' },
    { value: 'date', label: 'Date', icon: '📅' },
    { value: 'time', label: 'Time', icon: '🕐' },
  ];

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-gray-50 p-6 rounded-lg border-2 border-gray-200"
    >
      {!isPreview && (
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div {...attributes} {...listeners} className="cursor-grab p-1">
              ⋮⋮
            </div>
            <span className="text-sm text-gray-500">Section</span>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => copySection(section)}
              className="p-2 text-gray-500 hover:text-gray-700"
              title="Copy Section"
            >
              📋
            </button>
            <button
              onClick={() => pasteQuestion(section.id)}
              className="p-2 text-gray-500 hover:text-gray-700"
              title="Paste"
            >
              📄
            </button>
            <button
              onClick={() => dispatch(deleteSection({ formId, sectionId: section.id }))}
              className="p-2 text-red-500 hover:text-red-700"
              title="Delete Section"
            >
              🗑️
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {!isPreview ? (
          <>
            <input
              type="text"
              value={section.title}
              onChange={(e) => dispatch(updateSection({ formId, sectionId: section.id, updates: { title: e.target.value } }))}
              className="w-full text-xl font-bold p-2 border-b-2 border-gray-300 focus:border-blue-500 outline-none bg-transparent"
              placeholder="Section Title"
            />
            <textarea
              value={section.description}
              onChange={(e) => dispatch(updateSection({ formId, sectionId: section.id, updates: { description: e.target.value } }))}
              className="w-full p-2 border border-gray-300 rounded resize-none bg-transparent"
              placeholder="Section Description"
              rows={2}
            />
          </>
        ) : (
          <>
            <h2 className="text-xl font-bold">{section.title}</h2>
            {section.description && <p className="text-gray-600">{section.description}</p>}
          </>
        )}

        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={section.questions.map(q => q.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-4">
              {section.questions.map((question) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  sectionId={section.id}
                  formId={formId}
                  isPreview={isPreview}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>

        {!isPreview && (
          <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-300">
            {questionTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => addNewQuestion(section.id, type.value as Question['type'])}
                className="flex items-center space-x-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                title={`Add ${type.label}`}
              >
                <span>{type.icon}</span>
                <span className="text-sm">{type.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}