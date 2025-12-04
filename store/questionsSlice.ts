import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Question, Section } from '@/lib/types';

interface QuestionsState {
  sections: { [formId: string]: Section[] };
  clipboard: { type: 'question' | 'section'; data: Question | Section } | null;
}

const initialState: QuestionsState = {
  sections: {},
  clipboard: null,
};

const questionsSlice = createSlice({
  name: 'questions',
  initialState,
  reducers: {
    addSection: (state, action: PayloadAction<{ formId: string; section: Section }>) => {
      const { formId, section } = action.payload;
      if (!state.sections[formId]) state.sections[formId] = [];
      state.sections[formId].push(section);
    },
    updateSection: (state, action: PayloadAction<{ formId: string; sectionId: string; updates: Partial<Section> }>) => {
      const { formId, sectionId, updates } = action.payload;
      const section = state.sections[formId]?.find(s => s.id === sectionId);
      if (section) Object.assign(section, updates);
    },
    deleteSection: (state, action: PayloadAction<{ formId: string; sectionId: string }>) => {
      const { formId, sectionId } = action.payload;
      if (state.sections[formId]) {
        state.sections[formId] = state.sections[formId].filter(s => s.id !== sectionId);
      }
    },
    reorderSections: (state, action: PayloadAction<{ formId: string; sections: Section[] }>) => {
      const { formId, sections } = action.payload;
      state.sections[formId] = sections;
    },
    addQuestion: (state, action: PayloadAction<{ formId: string; sectionId: string; question: Question }>) => {
      const { formId, sectionId, question } = action.payload;
      const section = state.sections[formId]?.find(s => s.id === sectionId);
      if (section) section.questions.push(question);
    },
    updateQuestion: (state, action: PayloadAction<{ formId: string; sectionId: string; questionId: string; updates: Partial<Question> }>) => {
      const { formId, sectionId, questionId, updates } = action.payload;
      const section = state.sections[formId]?.find(s => s.id === sectionId);
      const question = section?.questions.find(q => q.id === questionId);
      if (question) Object.assign(question, updates);
    },
    deleteQuestion: (state, action: PayloadAction<{ formId: string; sectionId: string; questionId: string }>) => {
      const { formId, sectionId, questionId } = action.payload;
      const section = state.sections[formId]?.find(s => s.id === sectionId);
      if (section) {
        section.questions = section.questions.filter(q => q.id !== questionId);
      }
    },
    reorderQuestions: (state, action: PayloadAction<{ formId: string; sectionId: string; questions: Question[] }>) => {
      const { formId, sectionId, questions } = action.payload;
      const section = state.sections[formId]?.find(s => s.id === sectionId);
      if (section) section.questions = questions;
    },
    copyToClipboard: (state, action: PayloadAction<{ type: 'question' | 'section'; data: Question | Section }>) => {
      state.clipboard = action.payload;
    },
    pasteFromClipboard: (state, action: PayloadAction<{ formId: string; sectionId?: string }>) => {
      if (!state.clipboard) return;
      const { formId, sectionId } = action.payload;
      
      if (state.clipboard.type === 'question' && sectionId) {
        const section = state.sections[formId]?.find(s => s.id === sectionId);
        if (section) {
          const newQuestion = { ...state.clipboard.data as Question, id: Date.now().toString() };
          section.questions.push(newQuestion);
        }
      } else if (state.clipboard.type === 'section') {
        if (!state.sections[formId]) state.sections[formId] = [];
        const newSection = { ...state.clipboard.data as Section, id: Date.now().toString() };
        state.sections[formId].push(newSection);
      }
    },
  },
});

export const {
  addSection, updateSection, deleteSection, reorderSections,
  addQuestion, updateQuestion, deleteQuestion, reorderQuestions,
  copyToClipboard, pasteFromClipboard
} = questionsSlice.actions;
export default questionsSlice.reducer;