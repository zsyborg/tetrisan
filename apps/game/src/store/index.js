import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../reducers/index.jsx';

const store = configureStore({
  reducer: rootReducer,
  devTools: true,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
