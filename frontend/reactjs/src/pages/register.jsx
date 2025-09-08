import React, { useState } from "react";
import { Button, Col, Divider, Form, Input, notification, Row } from "antd";
import { createUserApi } from "../util/api";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeftOutlined } from "@ant-design/icons";
import "antd/dist/reset.css"; // reset css v5

const RegisterPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const [api, contextHolder] = notification.useNotification();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const data = await createUserApi(values.name, values.email, values.password);
      
      if (data.EC === 0) {
        // Sử dụng api thay vì notification trực tiếp để có animation
        api.success({
          message: "Đăng ký thành công",
          description: data.EM || "Tài khoản đã được tạo.",
          placement: "topRight",
          duration: 4,
          showProgress: true,
          pauseOnHover: true,
        });

        form.resetFields();
        
        // Delay navigation để user có thể thấy thông báo
        setTimeout(() => {
          navigate("/login");
        }, 1500);
      } else {
        // Xử lý trường hợp lỗi từ server
        api.error({
          message: "Đăng ký thất bại",
          description: data.EM || "Có lỗi xảy ra, vui lòng thử lại.",
          placement: "topRight",
          duration: 4,
          showProgress: true,
          pauseOnHover: true,
        });
      }
    } catch (err) {
      console.error("Lỗi khi tạo user:", err);
      const errorMsg =
        err.response?.data?.EM ||
        err.response?.data?.message ||
        "Không thể kết nối đến server";

      api.error({
        message: "Lỗi",
        description: errorMsg,
        placement: "topRight",
        duration: 4,
        showProgress: true,
        pauseOnHover: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {contextHolder}
      
      <Row justify="center" style={{ marginTop: 30 }}>
        <Col xs={24} md={16} lg={8}>
          <fieldset style={{ 
            padding: 15, 
            margin: 5, 
            border: "1px solid #ccc", 
            borderRadius: 5,
            transition: "all 0.3s ease",
          }}>
            <legend>Đăng Ký Tài Khoản</legend>
            <Form form={form} name="register-form" onFinish={onFinish} layout="vertical">
              <Form.Item
                label="Email"
                name="email"
                rules={[{ required: true, type: "email", message: "Vui lòng nhập email hợp lệ!" }]}
              >
                <Input placeholder="Nhập email" />
              </Form.Item>

              <Form.Item
                label="Mật khẩu"
                name="password"
                rules={[
                  { required: true, message: "Vui lòng nhập mật khẩu!" },
                  { min: 6, message: "Mật khẩu tối thiểu 6 ký tự" },
                ]}
              >
                <Input.Password placeholder="Nhập mật khẩu" />
              </Form.Item>

              <Form.Item
                label="Họ và tên"
                name="name"
                rules={[
                  { required: true, message: "Vui lòng nhập họ và tên!" },
                  { min: 2, message: "Tên tối thiểu 2 ký tự" },
                ]}
              >
                <Input placeholder="Nhập họ và tên" />
              </Form.Item>

              <Form.Item>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  block 
                  loading={loading} 
                  size="large"
                  style={{
                    transition: "all 0.3s ease",
                  }}
                >
                  {loading ? "Đang xử lý..." : "Đăng ký"}
                </Button>
              </Form.Item>
            </Form>

            <Link to="/" style={{ display: "block", marginTop: 10 }}>
              <ArrowLeftOutlined /> Quay lại trang chủ
            </Link>

            <Divider />

            <div style={{ textAlign: "center" }}>
              Đã có tài khoản? <Link to="/login">Đăng nhập ngay</Link>
            </div>
          </fieldset>
        </Col>
      </Row>
    </>
  );
};

export default RegisterPage;