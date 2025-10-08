import { configureStore } from '@reduxjs/toolkit';
import profileReducer from './ProfileSlice';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

const persistConfig = {
  key: 'offlineActions',
  storage: AsyncStorage,
  whitelist: ['offlineActions'], 
};

const persistedReducer = persistReducer(persistConfig, profileReducer);

export const store = configureStore({
  reducer: {
    offlineActions: persistedReducer,
  },
});

export const persistor = persistStore(store);
