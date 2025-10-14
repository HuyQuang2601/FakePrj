// src/components/forms/RegisterForm.tsx
import React from 'react';
import { Form, Input, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import '../../styles/input.css';

const RegisterForm: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const onFinish = async (values: any) => {
    try {
      const { fullName, email, password, confirmPassword } = values;

      // ✅ Kiểm tra xác nhận mật khẩu
      if (password !== confirmPassword) {
        Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Mật khẩu xác nhận không khớp.',
          confirmButtonColor: '#1890ff',
        });
        return;
      }

      // ✅ Lấy danh sách user từ JSON Server
      const res = await fetch('http://localhost:5000/users');
      if (!res.ok) throw new Error('Không thể kết nối tới server!');
      const users = await res.json();

      // ✅ Kiểm tra email trùng
      const isDuplicate = users.some((u: any) => u.email === email);
      if (isDuplicate) {
        Swal.fire({
          icon: 'error',
          title: 'Email đã tồn tại!',
          text: 'Vui lòng dùng email khác để đăng ký.',
          confirmButtonColor: '#1890ff',
        });
        return;
      }

      // ✅ Mặc định tất cả user mới là "member"
      const newUser = {
        fullName,
        email,
        password,
        role: 'member',
      };

      // ✅ Gửi request POST tới json-server
      const addUser = await fetch('http://localhost:5000/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser),
      });

      if (!addUser.ok) throw new Error('Không thể thêm người dùng mới!');

      Swal.fire({
        icon: 'success',
        title: 'Đăng ký thành công!',
        text: 'Tài khoản của bạn đã được tạo thành công.',
        timer: 1500,
        showConfirmButton: false,
      });

      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Lỗi hệ thống!',
        text: 'Không thể kết nối tới máy chủ. Vui lòng thử lại sau.',
        confirmButtonColor: '#1890ff',
      });
      console.error('Đăng ký lỗi:', error);
    }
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
        padding: '10px',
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
        Đăng ký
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
          form={form}
          name="register"
          onFinish={onFinish}
          layout="vertical"
          size="large"
        >
          <Form.Item
            name="fullName"
            rules={[{ required: true, message: 'Họ và tên là bắt buộc!' }]}
          >
            <Input
              placeholder="Họ và tên"
              style={{ textAlign: 'center', padding: '12px' }}
            />
          </Form.Item>

          <Form.Item
            name="email"
            rules={[
              { required: true, message: 'Email là bắt buộc!' },
              { type: 'email', message: 'Email không hợp lệ!' },
            ]}
          >
            <Input
              placeholder="Nhập email"
              style={{ textAlign: 'center', padding: '12px' }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              { required: true, message: 'Mật khẩu là bắt buộc!' },
              { min: 8, message: 'Mật khẩu phải ít nhất 8 ký tự!' },
            ]}
          >
            <Input.Password
              placeholder="Nhập mật khẩu"
              className="custom-input"
              style={{ textAlign: 'center', padding: '12px' }}
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            rules={[{ required: true, message: 'Xác nhận mật khẩu là bắt buộc!' }]}
          >
            <Input.Password
              className="custom-input"
              placeholder="Xác nhận mật khẩu"
              style={{ textAlign: 'center', padding: '12px' }}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              style={{
                backgroundColor: '#1890ff',
                borderColor: '#1890ff',
              }}
            >
              Đăng ký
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
          Đã có tài khoản?{' '}
          <a href="/login" style={{ color: '#1890ff' }}>
            Đăng nhập
          </a>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;