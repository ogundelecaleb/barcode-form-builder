import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Response } from '@/lib/types';

interface ResponsesState {
  responses: Response[];
  currentResponse: { [questionId: string]: string | string[] | number | Date };
}

const initialState: ResponsesState = {
  responses: [],
  currentResponse: {},
};

const responsesSlice = createSlice({
  name: 'responses',
  initialState,
  reducers: {
    updateCurrentResponse: (state, action: PayloadAction<{ questionId: string; value: string | string[] | number | Date }>) => {
      const { questionId, value } = action.payload;
      state.currentResponse[questionId] = value;
    },
    submitResponse: (state, action: PayloadAction<{ formId: string }>) => {
      const { formId } = action.payload;
      state.responses.push({
        formId,
        answers: { ...state.currentResponse }
      });
      state.currentResponse = {};
    },
    clearCurrentResponse: (state) => {
      state.currentResponse = {};
    },
  },
});

export const { updateCurrentResponse, submitResponse, clearCurrentResponse } = responsesSlice.actions;
export default responsesSlice.reducer;