// src/components/layouts/ProjectManagementLayout.tsx
import React from 'react';
import { Layout, Pagination, message } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../redux/store';
import { logout } from '../../redux/authSlice';
import type { TablePaginationConfig } from 'antd/es/table';

const { Header, Content } = Layout;

// 🆕 Thêm noStyle vào props
interface ProjectManagementLayoutProps {
  children: React.ReactNode;
  pagination?: TablePaginationConfig;
  noStyle?: boolean;
}

const ProjectManagementLayout: React.FC<ProjectManagementLayoutProps> = ({
  children,
  pagination,
  noStyle = false, // mặc định có style
  
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const currentUser = useSelector((state: RootState) => state.auth.currentUser);
  const storedUserId = localStorage.getItem('currentUserId');

  React.useEffect(() => {
    if (!currentUser && !storedUserId) {
      message.warning('Vui lòng đăng nhập để truy cập trang này!');
      navigate('/login', { replace: true });
    }
  }, [currentUser, storedUserId, navigate]);

  const handleLogout = () => {
    dispatch(logout());
    message.success('Đã đăng xuất!');
    navigate('/login', { replace: true });
  };

  return (
    <Layout style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Header
        style={{
          backgroundColor: '#1f1f1f',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 180px',
          width: '100%',
        }}
      >
        <div style={{ color: 'white', fontSize: 18, fontWeight: 500 }}>
          Quản Lý Dự Án
        </div>
        <div className="nav-links">
          <span
            className={`nav-item ${location.pathname === '/project-management' ? 'active' : ''}`}
            onClick={() => navigate('/project-management')}
          >
            Dự Án
          </span>
          <span
            className={`nav-item ${location.pathname === '/tasks' ? 'active' : ''}`}
            onClick={() => navigate('/tasks')}
          >
            Nhiệm Vụ của tôi
          </span>
          <span className="nav-item" onClick={handleLogout}>
            Đăng Xuất
          </span>
        </div>
      </Header>

      <Layout style={{ padding: '40px 180px' }}>
        <Content
          className="site-layout-project-management"
          style={
            noStyle
              ? {} // 🟢 không có style nếu noStyle = true
              : {
                  backgroundColor: '#fff',
                  borderRadius: 8,
                  boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                  padding: '0 32px',
                  minHeight: 500,
                }
          }
        >
          {children}
        </Content>
      </Layout>

      {pagination && (
        <div
          style={{
            marginBottom: 24,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Pagination
            current={pagination.current}
            pageSize={pagination.pageSize}
            total={pagination.total}
            onChange={pagination.onChange}
            showSizeChanger={pagination.showSizeChanger}
            pageSizeOptions={pagination.pageSizeOptions}
          />
        </div>
      )}

      <footer
        style={{
          backgroundColor: '#1f1f1f',
          color: '#fff',
          textAlign: 'center',
          padding: '16px 0',
          fontSize: 14,
        }}
      >
        © 2025 Team management. All rights reserved.
      </footer>
    </Layout>
  );
};

export default ProjectManagementLayout;
