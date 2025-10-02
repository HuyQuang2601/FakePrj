// src/pages/RegisterPage.tsx
import RegisterForm from '../../client/src/conponents/forms/RegisterForm';
import ProjectManagementLayout from '../../client/src/conponents/layouts/ProjectManagementLayout';
import ProjectManagementPage from './conponents/layouts/ProjectManagementPage';

const RegisterPage: React.FC = () => (
  <ProjectManagementLayout>
    <ProjectManagementPage/>
  </ProjectManagementLayout>
);

export default RegisterPage;