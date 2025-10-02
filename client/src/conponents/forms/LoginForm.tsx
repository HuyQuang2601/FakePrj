// src/components/forms/LoginForm.tsx
import React from 'react';
import { Form, Input, Button } from 'antd';

const LoginForm: React.FC = () => {
  const onFinish = (values: any) => {
    console.log('Đăng nhập thành công:', values);
    // Gọi API đăng nhập ở đây
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log('Lỗi validate:', errorInfo);
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Đăng Nhập</h2>
      <Form
        name="login"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        layout="vertical"
      >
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

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Đăng Nhập
          </Button>
        </Form.Item>
      </Form>
      <p className="text-center mt-4 text-gray-600">Chưa có tài khoản? <a href="/register" className="text-blue-500">Đăng Ký</a></p>
    </div>
  );
};

export default LoginForm;