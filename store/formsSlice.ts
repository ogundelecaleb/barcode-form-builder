import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Form } from '@/lib/types';

interface FormsState {
  forms: Form[];
  currentFormId: string | null;
}

const initialState: FormsState = {
  forms: [],
  currentFormId: null,
};

const formsSlice = createSlice({
  name: 'forms',
  initialState,
  reducers: {
    createForm: (state, action: PayloadAction<Form>) => {
      state.forms.push(action.payload);
      state.currentFormId = action.payload.id;
    },
    updateForm: (state, action: PayloadAction<{ id: string; updates: Partial<Form> }>) => {
      const form = state.forms.find(f => f.id === action.payload.id);
      if (form) {
        Object.assign(form, action.payload.updates);
      }
    },
    deleteForm: (state, action: PayloadAction<string>) => {
      state.forms = state.forms.filter(f => f.id !== action.payload);
      if (state.currentFormId === action.payload) {
        state.currentFormId = null;
      }
    },
    setCurrentForm: (state, action: PayloadAction<string>) => {
      state.currentFormId = action.payload;
    },
  },
});

export const { createForm, updateForm, deleteForm, setCurrentForm } = formsSlice.actions;
export default formsSlice.reducer;