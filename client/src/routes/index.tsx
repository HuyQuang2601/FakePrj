// src/routes/index.tsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ProjectManagementPage from "../conponents/layouts/ProjectManagementPage";
import ProjectDetailPage from "../conponents/layouts/ProjectDetailPage";
import RegisterPage from "../pages/RegisterPage";
import LoginPage from "../pages/LoginPage";
import MyTaskPage from "../conponents/layouts/MyTaskPage";

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />

      <Route path="/project-management" element={<ProjectManagementPage />} />
      <Route
        path="/project-detail/:projectId"
        element={<ProjectDetailPage />}
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
      <Route path="/tasks" element={<MyTaskPage />} />
    </Routes>
  );
};

export default AppRoutes;
