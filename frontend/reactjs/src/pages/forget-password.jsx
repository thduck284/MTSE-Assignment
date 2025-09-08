import React, { useState } from "react";
import { Button, Col, Form, Input, notification, Row, Card, Steps } from "antd";
import { forgotPasswordApi, verifyOtpApi, resetPasswordApi } from "../util/api";
import { Link } from "react-router-dom";
import { MailOutlined, SafetyOutlined, LockOutlined } from "@ant-design/icons";

const { Step } = Steps;

const ForgotPasswordPage = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [api, contextHolder] = notification.useNotification();

  const handleEmailSubmit = async (values) => {
    setLoading(true);
    try {
      const res = await forgotPasswordApi(values.email);
      if (res.EC === 0) {
        api.success({
          message: "Gửi OTP thành công!",
          description: res.EM || "Mã OTP đã được gửi đến email của bạn.",
          placement: "topRight",
          duration: 4,
          showProgress: true,
          pauseOnHover: true,
          icon: <MailOutlined style={{ color: "#52c41a" }} />,
        });
        setEmail(values.email);
        setTimeout(() => setStep(2), 800);
      } else {
        api.error({
          message: "Gửi OTP thất bại",
          description: res.EM || "Không thể gửi OTP đến email này.",
          placement: "topRight",
          duration: 4,
          showProgress: true,
          pauseOnHover: true,
        });
      }
    } catch (err) {
      const errorMsg = err.response?.data?.EM || "Không thể kết nối đến server";
      api.error({
        message: "Lỗi kết nối",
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

  const handleOtpSubmit = async (values) => {
    setLoading(true);
    try {
      const res = await verifyOtpApi(email, values.otp);
      if (res.EC === 0) {
        api.success({
          message: "Xác thực OTP thành công!",
          description: "Mã OTP hợp lệ, bạn có thể đặt lại mật khẩu.",
          placement: "topRight",
          duration: 4,
          showProgress: true,
          pauseOnHover: true,
          icon: <SafetyOutlined style={{ color: "#52c41a" }} />,
        });
        setOtp(values.otp);
        setTimeout(() => setStep(3), 800);
      } else {
        api.error({
          message: "OTP không hợp lệ",
          description: res.EM || "Mã OTP không đúng hoặc đã hết hạn.",
          placement: "topRight",
          duration: 4,
          showProgress: true,
          pauseOnHover: true,
        });
      }
    } catch (err) {
      const errorMsg = err.response?.data?.EM || "Không thể kết nối đến server";
      api.error({
        message: "Lỗi kết nối",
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

  const handleResetPassword = async (values) => {
    setLoading(true);
    try {
      const res = await resetPasswordApi(email, otp, values.newPassword);
      if (res.EC === 0) {
        api.success({
          message: "Đổi mật khẩu thành công!",
          description: res.EM || "Mật khẩu đã được cập nhật, bạn có thể đăng nhập ngay.",
          placement: "topRight",
          duration: 5,
          showProgress: true,
          pauseOnHover: true,
          icon: <LockOutlined style={{ color: "#52c41a" }} />,
        });
        setTimeout(() => {
          setStep(1);
          setEmail("");
          setOtp("");
        }, 2000);
      } else {
        api.error({
          message: "Đổi mật khẩu thất bại",
          description: res.EM || "Không thể cập nhật mật khẩu.",
          placement: "topRight",
          duration: 4,
          showProgress: true,
          pauseOnHover: true,
        });
      }
    } catch (err) {
      const errorMsg = err.response?.data?.EM || "Không thể kết nối đến server";
      api.error({
        message: "Lỗi kết nối",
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

  const getStepTitle = () => {
    switch (step) {
      case 1:
        return "Nhập Email";
      case 2:
        return "Xác thực OTP";
      case 3:
        return "Đặt lại mật khẩu";
      default:
        return "Quên mật khẩu";
    }
  };

  return (
    <>
      {contextHolder}
      <Row justify="center" style={{ marginTop: 30 }}>
        <Col xs={24} md={16} lg={8}>
          <Card
            title={getStepTitle()}
            style={{ borderRadius: 8, boxShadow: "0 4px 12px rgba(0,0,0,0.1)", transition: "all 0.3s ease" }}
            extra={
              <Steps current={step - 1} size="small">
                <Step icon={<MailOutlined />} />
                <Step icon={<SafetyOutlined />} />
                <Step icon={<LockOutlined />} />
              </Steps>
            }
          >
            {step === 1 && (
              <Form onFinish={handleEmailSubmit} layout="vertical">
                <Form.Item
                  label="Email"
                  name="email"
                  rules={[{ required: true, type: "email", message: "Vui lòng nhập email hợp lệ!" }]}
                >
                  <Input placeholder="Nhập email để nhận mã OTP" prefix={<MailOutlined />} size="large" />
                </Form.Item>
                <Form.Item>
                  <Button type="primary" htmlType="submit" block loading={loading} size="large" style={{ borderRadius: 6 }}>
                    {loading ? "Đang gửi OTP..." : "Gửi mã OTP"}
                  </Button>
                </Form.Item>
                <Link to="/login" style={{ display: "block", textAlign: "center" }}>
                  ← Quay lại đăng nhập
                </Link>
              </Form>
            )}

            {step === 2 && (
              <Form onFinish={handleOtpSubmit} layout="vertical">
                <Form.Item
                  label="Mã OTP"
                  name="otp"
                  rules={[
                    { required: true, message: "Vui lòng nhập mã OTP!" },
                    { len: 6, message: "Mã OTP có 6 chữ số!" },
                  ]}
                >
                  <Input placeholder="Nhập mã OTP từ email" prefix={<SafetyOutlined />} size="large" maxLength={6} />
                </Form.Item>
                <Form.Item>
                  <Button type="primary" htmlType="submit" block loading={loading} size="large" style={{ borderRadius: 6 }}>
                    {loading ? "Đang xác thực..." : "Xác nhận OTP"}
                  </Button>
                </Form.Item>
                <div style={{ textAlign: "center", color: "#666" }}>OTP đã được gửi đến: <strong>{email}</strong></div>
              </Form>
            )}

            {step === 3 && (
              <Form onFinish={handleResetPassword} layout="vertical">
                <Form.Item
                  label="Mật khẩu mới"
                  name="newPassword"
                  rules={[
                    { required: true, message: "Vui lòng nhập mật khẩu mới!" },
                    { min: 6, message: "Mật khẩu tối thiểu 6 ký tự!" },
                  ]}
                >
                  <Input.Password placeholder="Nhập mật khẩu mới" prefix={<LockOutlined />} size="large" />
                </Form.Item>
                <Form.Item
                  label="Xác nhận mật khẩu"
                  name="confirmPassword"
                  dependencies={["newPassword"]}
                  rules={[
                    { required: true, message: "Vui lòng xác nhận mật khẩu!" },
                    ({ getFieldValue }) => ({
                      validator(_, value) {
                        if (!value || getFieldValue("newPassword") === value) {
                          return Promise.resolve();
                        }
                        return Promise.reject(new Error("Mật khẩu xác nhận không khớp!"));
                      },
                    }),
                  ]}
                >
                  <Input.Password placeholder="Xác nhận mật khẩu mới" prefix={<LockOutlined />} size="large" />
                </Form.Item>
                <Form.Item>
                  <Button type="primary" htmlType="submit" block loading={loading} size="large" style={{ borderRadius: 6 }}>
                    {loading ? "Đang cập nhật..." : "Đặt lại mật khẩu"}
                  </Button>
                </Form.Item>
              </Form>
            )}
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default ForgotPasswordPage;
