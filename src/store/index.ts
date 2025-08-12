import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import canvasSlice from './slices/canvasSlice';
import uiSlice from './slices/uiSlice';
import templatesSlice from './slices/templatesSlice';
import userSlice from './slices/userSlice';
import { canvasMiddleware } from './middleware/canvasMiddleware';

const rootReducer = combineReducers({
  canvas: canvasSlice,
  ui: uiSlice,
  templates: templatesSlice,
  user: userSlice
});

const persistConfig = {
  key: 'cv-builder',
  storage,
  whitelist: ['canvas', 'user'], // Only persist canvas and user data
  version: 1
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
      }
    }).concat(canvasMiddleware),
  devTools: process.env.NODE_ENV !== 'production'
});

export const persistor = persistStore(store);

// export type RootState = ReturnType<typeof store.getState>;
export type RootState = {
  canvas: ReturnType<typeof canvasSlice>
  ui: ReturnType<typeof uiSlice>
  templates: ReturnType<typeof templatesSlice>
  user: ReturnType<typeof userSlice>
}
export type AppDispatch = typeof store.dispatch;