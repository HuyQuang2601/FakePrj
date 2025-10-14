// src/redux/store.ts
import { configureStore } from '@reduxjs/toolkit';
import taskReducer from './taskSlice';
import projectReducer from './projectSlice'; // Import reducer cho projects
import type { TypedUseSelectorHook } from 'react-redux';
import { useDispatch, useSelector } from 'react-redux';
import authReducer from "./authSlice";


export const store = configureStore({
  reducer: {
    tasks: taskReducer,
    projects: projectReducer, 
    auth: authReducer, 
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;