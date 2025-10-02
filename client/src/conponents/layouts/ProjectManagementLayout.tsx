// src/components/layouts/ProjectManagementLayout.tsx
import React from 'react';
import { Layout, Menu, Breadcrumb } from 'antd';
const { Header, Content, Sider } = Layout;

const ProjectManagementLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header className="bg-blue-500 text-white p-4">
        <h1 className="text-xl">Quản Lý Dự Án</h1>
      </Header>
      <Layout>
        <Sider width={200} className="bg-gray-100">
          <Menu
            mode="inline"
            defaultSelectedKeys={['1']}
            style={{ height: '100%', borderRight: 0 }}
          >
            <Menu.Item key="1">Danh Sách Dự Án</Menu.Item>
            <Menu.Item key="2">Nhiệm Vụ</Menu.Item>
            <Menu.Item key="3">Thành Viên</Menu.Item>
          </Menu>
        </Sider>
        <Layout style={{ padding: '0 24px 24px' }}>
          <Breadcrumb style={{ margin: '16px 0' }}>
            <Breadcrumb.Item>Trang Chủ</Breadcrumb.Item>
            <Breadcrumb.Item>Danh Sách Dự Án</Breadcrumb.Item>
          </Breadcrumb>
          <Content
            className="bg-white p-6 rounded-lg shadow-md"
            style={{ margin: 0, minHeight: 280 }}
          >
            {children}
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default ProjectManagementLayout;