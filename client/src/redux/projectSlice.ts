// src/redux/projectSlice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface IProject {
  id: string;
  name: string;
  description: string;
  image?: string;
  members: { userId: string; role: string }[];
}

interface ProjectState {
  projects: IProject[];
}

const initialState: ProjectState = {
  projects: [],
};

const projectSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    setProjects: (state, action: PayloadAction<IProject[]>) => {
      state.projects = action.payload;
    },
    addProject: (state, action: PayloadAction<IProject>) => {
      state.projects.push(action.payload);
    },
    deleteProject: (state, action: PayloadAction<string>) => {
      state.projects = state.projects.filter(
        (project) => project.id !== action.payload
      );
    },
    updateProject: (state, action: PayloadAction<IProject>) => {
      const index = state.projects.findIndex(
        (project) => project.id === action.payload.id
      );
      if (index !== -1) {
        state.projects[index] = {
          ...state.projects[index],
          ...action.payload,
        };
      }
    },
  },
});

export const { setProjects, addProject, deleteProject, updateProject } =
  projectSlice.actions;

export default projectSlice.reducer;