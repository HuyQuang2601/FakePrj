import React from 'react';
import { Form, Input, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import '../../styles/input.css'; 
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../../redux/authSlice'; 

const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onFinish = async (values: any) => {
    const { email, password } = values;

    try {
      const res = await fetch('http://localhost:5000/users');
      if (!res.ok) {
        throw new Error('Không thể kết nối tới server');
      }

      const users = await res.json();
      console.log("Danh sách người dùng từ API:", users); // Debug
      const existingUser = users.find(
        (user: any) => user.email === email && user.password === password
      );

      if (!existingUser) {
        Swal.fire({
          icon: 'error',
          title: 'Đăng nhập thất bại!',
          text: 'Email hoặc mật khẩu không đúng. Vui lòng thử lại.',
          confirmButtonColor: '#1890ff',
        });
        return;
      }

      console.log("Người dùng được tìm thấy:", existingUser); // Debug
      dispatch(loginSuccess(existingUser));

      Swal.fire({
        icon: 'success',
        title: 'Đăng nhập thành công!',
        text: `Chào mừng, ${existingUser.fullName}!`,
        showConfirmButton: true,
        timer: 1500,
      });

      setTimeout(() => {
        navigate('/project-management', { replace: true }); // Sử dụng replace
      }, 1500);
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Lỗi hệ thống!',
        text: `Không thể kết nối tới máy chủ. Vui lòng thử lại sau. Chi tiết: ${error.message}`,
        confirmButtonColor: '#1890ff',
      });
      console.error('Lỗi đăng nhập:', error);
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log('Lỗi validate:', errorInfo);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        padding: '20px',
      }}
    >
      <h1
        style={{
          textAlign: 'center',
          marginBottom: '30px',
          fontSize: '52px',
          color: '#333',
          fontWeight: 600,
        }}
      >
        Đăng nhập
      </h1>

      <div
        style={{
          backgroundColor: 'white',
          padding: '40px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          width: '100%',
          maxWidth: '400px',
        }}
      >
        <Form
          name="login"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          layout="vertical"
          size="large"
        >
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Email là bắt buộc!' },
              { type: 'email', message: 'Email không hợp lệ!' },
            ]}
          >
            <Input
              placeholder="Địa chỉ email"
              className="custom-input"
              style={{ padding: '12px' }}
            />
          </Form.Item>

          <Form.Item
            label="Mật khẩu"
            name="password"
            rules={[{ required: true, message: 'Mật khẩu là bắt buộc!' }]}
          >
            <Input.Password
              placeholder="Mật khẩu"
              className="custom-input"
              style={{ padding: '12px' }}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              style={{
                padding: '25px',
                marginTop: '30px',
                fontWeight: 500,
              }}
            >
              Đăng nhập
            </Button>
          </Form.Item>
        </Form>

        <p
          style={{
            textAlign: 'center',
            marginTop: '20px',
            color: '#666',
          }}
        >
          Chưa có tài khoản?{' '}
          <a href="/register" style={{ color: '#1890ff' }}>
            Đăng ký
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;