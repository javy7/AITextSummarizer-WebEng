import { configureStore } from '@reduxjs/toolkit';
import summarizerReducer from './summarizerSlice';

const store = configureStore({
  reducer: {
    summarizer: summarizerReducer,
  },
});

export default store;