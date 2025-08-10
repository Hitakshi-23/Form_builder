import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type AnyForm = any;

interface FormState {
  forms: AnyForm[];
  currentForm: AnyForm | null;
}

const initialState: FormState = {
  forms: [],
  currentForm: null,
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    addForm(state, action: PayloadAction<AnyForm>) {
      state.forms.push(action.payload);
    },
    setForms(state, action: PayloadAction<AnyForm[]>) {
      state.forms = action.payload;
    },
    removeForm(state, action: PayloadAction<number>) {
      state.forms = state.forms.filter((_, i) => i !== action.payload);
    },
    setCurrentForm(state, action: PayloadAction<AnyForm | null>) {
      state.currentForm = action.payload;
    },
    clearForms(state) {
      state.forms = [];
      state.currentForm = null;
    },
  },
});

export const { addForm, setForms, removeForm, setCurrentForm, clearForms } = formSlice.actions;
export default formSlice.reducer;