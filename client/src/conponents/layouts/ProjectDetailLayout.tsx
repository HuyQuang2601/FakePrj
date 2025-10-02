// src/components/layouts/ProjectDetailLayout.tsx
import React from 'react';
import { Layout, Typography, Card } from 'antd';
const { Title } = Typography;
const { Content } = Layout;

const ProjectDetailLayout: React.FC<{ projectName: string; children: React.ReactNode }> = ({ projectName, children }) => {
  return (
    <Layout style={{ padding: '24px' }}>
      <Content>
        <Title level={2}>{projectName}</Title>
        <Card className="mb-4">
          <p>Trạng thái: Đang tiến hành</p>
          <p>Thành viên: AN, BA, DU</p>
          <p>Ngày bắt đầu: 01/10/2025</p>
          <p>Hạn chót: 15/10/2025</p>
        </Card>
        <div className="bg-white p-6 rounded-lg shadow-md">
          {children}
        </div>
      </Content>
    </Layout>
  );
};

export default ProjectDetailLayout;