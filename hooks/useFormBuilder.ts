import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { createForm, updateForm, setCurrentForm } from '@/store/formsSlice';
import { addSection, addQuestion } from '@/store/questionsSlice';
import { Form, Section, Question } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

export const useFormBuilder = () => {
  const dispatch = useDispatch();
  const { forms, currentFormId } = useSelector((state: RootState) => state.forms);
  const { sections } = useSelector((state: RootState) => state.questions);

  const currentForm = forms.find(f => f.id === currentFormId);
  const currentSections = currentFormId ? sections[currentFormId] || [] : [];

  const createNewForm = () => {
    const newForm: Form = {
      id: uuidv4(),
      title: 'Untitled Form',
      description: '',
      sections: [],
    };
    dispatch(createForm(newForm));
    
    // Add default section
    const defaultSection: Section = {
      id: uuidv4(),
      title: 'Section 1',
      description: '',
      questions: [],
    };
    dispatch(addSection({ formId: newForm.id, section: defaultSection }));
    
    return newForm.id;
  };

  const updateFormDetails = (updates: Partial<Form>) => {
    if (currentFormId) {
      dispatch(updateForm({ id: currentFormId, updates }));
    }
  };

  const addNewSection = () => {
    if (!currentFormId) return;
    
    const newSection: Section = {
      id: uuidv4(),
      title: `Section ${currentSections.length + 1}`,
      description: '',
      questions: [],
    };
    dispatch(addSection({ formId: currentFormId, section: newSection }));
  };

  const addNewQuestion = (sectionId: string, type: Question['type']) => {
    if (!currentFormId) return;
    
    const newQuestion: Question = {
      id: uuidv4(),
      type,
      label: 'Untitled Question',
      required: false,
      ...(type === 'multiple_choice' || type === 'checkbox' || type === 'dropdown' 
        ? { options: ['Option 1'] }
        : {}),
      ...(type === 'linear_scale' 
        ? { scale: { min: 1, max: 5, minLabel: 'Strongly Disagree', maxLabel: 'Strongly Agree' } }
        : {}),
    };
    dispatch(addQuestion({ formId: currentFormId, sectionId, question: newQuestion }));
  };

  return {
    forms,
    currentForm,
    currentSections,
    currentFormId,
    createNewForm,
    updateFormDetails,
    addNewSection,
    addNewQuestion,
    setCurrentForm: (formId: string) => dispatch(setCurrentForm(formId)),
  };
};