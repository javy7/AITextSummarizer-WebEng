import { createSlice } from '@reduxjs/toolkit';

const summarizerSlice = createSlice({
  name: 'summarizer',
  initialState: {
    text: '',
    summary: '',
    loading: false,
    error: null,
    copied: false,
  },
  reducers: {
    setText: (state, action) => {
      state.text = action.payload;
    },
    setSummary: (state, action) => {
      state.summary = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setCopied: (state, action) => {
      state.copied = action.payload;
    },
    clearAll: (state) => {
      state.text = '';
      state.summary = '';
      state.error = null;
      state.copied = false;
    },
  },
});

export const { setText, setSummary, setLoading, setError, setCopied, clearAll } =
  summarizerSlice.actions;

export default summarizerSlice.reducer;