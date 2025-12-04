import { configureStore } from '@reduxjs/toolkit';
import formsReducer from './formsSlice';
import questionsReducer from './questionsSlice';
import responsesReducer from './responsesSlice';

export const store = configureStore({
  reducer: {
    forms: formsReducer,
    questions: questionsReducer,
    responses: responsesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['responses/updateCurrentResponse'],
        ignoredPaths: ['responses.currentResponse'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Persist to localStorage
if (typeof window !== 'undefined') {
  store.subscribe(() => {
    const state = store.getState();
    localStorage.setItem('googleFormsClone', JSON.stringify({
      forms: state.forms,
      questions: state.questions,
    }));
  });

  // Load from localStorage
  const savedState = localStorage.getItem('googleFormsClone');
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      if (parsed.forms?.forms) {
        parsed.forms.forms.forEach((form: any) => {
          store.dispatch({ type: 'forms/createForm', payload: form });
        });
      }
      if (parsed.questions?.sections) {
        Object.entries(parsed.questions.sections).forEach(([formId, sections]) => {
          store.dispatch({ 
            type: 'questions/reorderSections', 
            payload: { formId, sections } 
          });
        });
      }
    } catch (error) {
      console.error('Failed to load saved state:', error);
    }
  }
}