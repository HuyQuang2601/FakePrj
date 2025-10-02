// src/redux/taskSlice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ITask } from '../interfaces/task.interface';

const initialState: { tasks: ITask[] } = {
  tasks: [],
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setTasks: (state, action: PayloadAction<ITask[]>) => {
      state.tasks = action.payload;
    },
    addTask: (state, action: PayloadAction<ITask>) => {
      state.tasks.push(action.payload);
    },
  },
});

export const { setTasks, addTask } = taskSlice.actions;
export default taskSlice.reducer;