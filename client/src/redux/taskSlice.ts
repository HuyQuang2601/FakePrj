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
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
    },
    updateTaskState: (state, action) => {
  const index = state.tasks.findIndex((t) => t.id === action.payload.id);
  if (index !== -1) state.tasks[index] = action.payload;
},

  },
});



export const { setTasks, addTask, deleteTask, updateTaskState } = taskSlice.actions;
export default taskSlice.reducer;