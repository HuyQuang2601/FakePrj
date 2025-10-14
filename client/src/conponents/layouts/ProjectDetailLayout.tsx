// src/components/layouts/ProjectDetailLayout.tsx
import React from 'react';
import { Layout, Typography } from 'antd';
const { Title } = Typography;
const { Content } = Layout;

const ProjectDetailLayout: React.FC<{ projectName: string; children: React.ReactNode }> = ({ projectName, children }) => {
  return (
    <Layout style={{ }}>
      <Content>
        <Title level={2}>{projectName}</Title>
        {children}
      </Content>
    </Layout>
  );
};

export default ProjectDetailLayout;