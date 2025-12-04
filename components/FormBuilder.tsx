'use client';

import { useFormBuilder } from '@/hooks/useFormBuilder';
import { useDispatch } from 'react-redux';
import { reorderSections } from '@/store/questionsSlice';
import SectionCard from './SectionCard';
import { DndContext, closestCenter, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';

interface FormBuilderProps {
  formId: string;
}

export default function FormBuilder({ formId }: FormBuilderProps) {
  const dispatch = useDispatch();
  const { currentForm, currentSections, updateFormDetails, addNewSection } = useFormBuilder();

  if (!currentForm) {
    return <div className="text-center py-8">Form not found</div>;
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = currentSections.findIndex(s => s.id === active.id);
    const newIndex = currentSections.findIndex(s => s.id === over.id);

    const newSections = [...currentSections];
    const [reorderedItem] = newSections.splice(oldIndex, 1);
    newSections.splice(newIndex, 0, reorderedItem);

    dispatch(reorderSections({ formId, sections: newSections }));
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Form Header */}
      <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-blue-500">
        <input
          type="text"
          value={currentForm.title}
          onChange={(e) => updateFormDetails({ title: e.target.value })}
          className="w-full text-3xl font-bold p-2 border-b-2 border-gray-300 focus:border-blue-500 outline-none mb-4"
          placeholder="Form Title"
        />
        <textarea
          value={currentForm.description}
          onChange={(e) => updateFormDetails({ description: e.target.value })}
          className="w-full text-gray-600 p-2 border border-gray-300 rounded resize-none"
          placeholder="Form Description"
          rows={3}
        />
      </div>

      {/* Sections */}
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={currentSections.map(s => s.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-6">
            {currentSections.map((section) => (
              <SectionCard
                key={section.id}
                section={section}
                formId={formId}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Add Section Button */}
      <div className="text-center">
        <button
          onClick={addNewSection}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-md"
        >
          + Add Section
        </button>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6">
        <button
          onClick={addNewSection}
          className="w-14 h-14 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 transition-colors flex items-center justify-center text-2xl"
          title="Add Section"
        >
          +
        </button>
      </div>
    </div>
  );
}