// src/components/forms/RegisterForm.tsx
import React from 'react';
import { Form, Input, Button } from 'antd';

const RegisterForm: React.FC = () => {
  const onFinish = (values: any) => {
    console.log('Đăng ký thành công:', values);
    // Gọi API đăng ký ở đây
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log('Lỗi validate:', errorInfo);
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Đăng Ký</h2>
      <Form
        name="register"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        layout="vertical"
      >
        <Form.Item
          label="Họ và Tên"
          name="fullName"
          rules={[{ required: true, message: 'Họ và tên là bắt buộc!' }]}
        >
          <Input placeholder="Nhập họ và tên" />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true, message: 'Email là bắt buộc!' }, { type: 'email', message: 'Email không hợp lệ!' }]}
        >
          <Input placeholder="Nhập email" />
        </Form.Item>

        <Form.Item
          label="Mật Khẩu"
          name="password"
          rules={[{ required: true, message: 'Mật khẩu là bắt buộc!' }, { min: 6, message: 'Mật khẩu phải ít nhất 6 ký tự!' }]}
        >
          <Input.Password placeholder="Nhập mật khẩu" />
        </Form.Item>

        <Form.Item
          label="Xác Nhận Mật Khẩu"
          name="confirmPassword"
          rules={[{ required: true, message: 'Xác nhận mật khẩu là bắt buộc!' }]}
        >
          <Input.Password placeholder="Nhập lại mật khẩu" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Đăng Ký
          </Button>
        </Form.Item>
      </Form>
      <p className="text-center mt-4 text-gray-600">Đã có tài khoản? <a href="/login" className="text-blue-500">Đăng Nhập</a></p>
    </div>
  );
};

export default RegisterForm;