import React, { useContext } from "react";
import { Button, Col, Divider, Form, Input, notification, Row } from "antd";
import { loginApi } from "../util/api";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../components/context/auth.context";
import { ArrowLeftOutlined } from "@ant-design/icons";

const LoginPage = () => {
  const navigate = useNavigate();
  const { setAuth } = useContext(AuthContext);

  const onFinish = async (values) => {
    const { email, password } = values;
    const res = await loginApi(email, password);
    // navigate("/home");

    if (res && res.EC === 0) {
      localStorage.setItem("access_token", res.access_token);

      notification.success({
        message: "Đăng nhập thành công",
        description: `Xin chào ${res?.user?.name || ""}`,
      });

      setAuth({
        isAuthenticated: true,
        user: {
          email: res?.user?.email ?? "",
          name: res?.user?.name ?? "",
        },
      });

      navigate("/home");
    } else {
      notification.error({
        message: "Đăng nhập thất bại",
        description: res?.EM ?? "Email hoặc mật khẩu không đúng",
      });
    }
  };

  const handleForgotPassword = async () => {
    const email = prompt("Nhập email của bạn để đặt lại mật khẩu:");
    if (!email) return;

    try {
      const res = await forgotPasswordApi(email);
      if (res && res.EC === 0) {
        alert(res.EM || "Link đặt lại mật khẩu đã được gửi vào email của bạn!");
      } else {
        alert(res.EM || "Có lỗi xảy ra, vui lòng thử lại!");
      }
    } catch (err) {
      console.error(err);
      alert("Không thể kết nối server!");
    }
  };

  return (
    <Row justify="center" style={{ marginTop: "30px" }}>
      <Col xs={24} md={16} lg={8}>
        <fieldset
          style={{
            padding: "15px",
            margin: "5px",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        >
          <legend>Đăng Nhập</legend>
          <Form
            name="login-form"
            onFinish={onFinish}
            autoComplete="off"
            layout="vertical"
          >
            <Form.Item
              label="Email"
              name="email"
              rules={[
                {
                  required: true,
                  type: "email",
                  message: "Vui lòng nhập email hợp lệ!",
                },
              ]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[
                {
                  required: true,
                  message: "Vui lòng nhập mật khẩu!",
                },
              ]}
            >
              <Input.Password />
            </Form.Item>

            <div style={{ textAlign: "right", marginBottom: 10 }}>
              <Link to="/forgot-password">Quên mật khẩu?</Link>
            </div>

            <Form.Item>
              <Button type="primary" htmlType="submit" block>
                Login
              </Button>
            </Form.Item>
          </Form>

          <Link to="/" style={{ display: "block", marginTop: 10 }}>
            <ArrowLeftOutlined /> Quay lại trang chủ
          </Link>

          <Divider />

          <div style={{ textAlign: "center" }}>
            Chưa có tài khoản? <Link to="/register">Đăng ký tại đây</Link>
          </div>
        </fieldset>
      </Col>
    </Row>
  );
};

export default LoginPage;
