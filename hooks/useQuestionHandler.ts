import { useDispatch } from 'react-redux';
import { updateQuestion, deleteQuestion, copyToClipboard, pasteFromClipboard } from '@/store/questionsSlice';
import { Question, Section } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

export const useQuestionHandler = (formId: string) => {
  const dispatch = useDispatch();

  const updateQuestionField = (sectionId: string, questionId: string, updates: Partial<Question>) => {
    dispatch(updateQuestion({ formId, sectionId, questionId, updates }));
  };

  const removeQuestion = (sectionId: string, questionId: string) => {
    dispatch(deleteQuestion({ formId, sectionId, questionId }));
  };

  const duplicateQuestion = (sectionId: string, question: Question) => {
    const duplicated: Question = {
      ...question,
      id: uuidv4(),
      label: `${question.label} (Copy)`,
    };
    dispatch(updateQuestion({ 
      formId, 
      sectionId, 
      questionId: duplicated.id, 
      updates: duplicated 
    }));
  };

  const copyQuestion = (question: Question) => {
    dispatch(copyToClipboard({ type: 'question', data: question }));
  };

  const copySection = (section: Section) => {
    dispatch(copyToClipboard({ type: 'section', data: section }));
  };

  const pasteQuestion = (sectionId: string) => {
    dispatch(pasteFromClipboard({ formId, sectionId }));
  };

  const pasteSection = () => {
    dispatch(pasteFromClipboard({ formId }));
  };

  const addOption = (sectionId: string, questionId: string, currentOptions: string[]) => {
    const newOptions = [...currentOptions, `Option ${currentOptions.length + 1}`];
    updateQuestionField(sectionId, questionId, { options: newOptions });
  };

  const updateOption = (sectionId: string, questionId: string, optionIndex: number, value: string, currentOptions: string[]) => {
    const newOptions = [...currentOptions];
    newOptions[optionIndex] = value;
    updateQuestionField(sectionId, questionId, { options: newOptions });
  };

  const removeOption = (sectionId: string, questionId: string, optionIndex: number, currentOptions: string[]) => {
    if (currentOptions.length > 1) {
      const newOptions = currentOptions.filter((_, index) => index !== optionIndex);
      updateQuestionField(sectionId, questionId, { options: newOptions });
    }
  };

  return {
    updateQuestionField,
    removeQuestion,
    duplicateQuestion,
    copyQuestion,
    copySection,
    pasteQuestion,
    pasteSection,
    addOption,
    updateOption,
    removeOption,
  };
};