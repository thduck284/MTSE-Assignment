import React, { useContext, useState } from "react";
import { HomeOutlined, UsergroupAddOutlined, SettingOutlined } from "@ant-design/icons";
import { Menu } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../auth.context";

const Header = () => {
  const navigate = useNavigate();
  const { auth, setAuth } = useContext(AuthContext);
  const [current, setCurrent] = useState("home");

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    setAuth({
      isAuthenticated: false,
      user: { email: "", name: "" },
    });
    setCurrent("home");
    navigate("/login"); 
  };

  const handleMenuClick = (e) => {
    setCurrent(e.key);
  };

  const menuItems = [
    {
      label: <Link to="/home">Home</Link>,
      key: "home",
      icon: <HomeOutlined />,
    },
    ...(auth.isAuthenticated
      ? [
          {
            label: <Link to="/user">Users</Link>,
            key: "user",
            icon: <UsergroupAddOutlined />,
          },
        ]
      : []),
    {
      label: `Welcome ${auth?.user?.email || ""}`,
      key: "account",
      icon: <SettingOutlined />,
      children: auth.isAuthenticated
        ? [
            {
              label: (
                <span onClick={handleLogout} style={{ cursor: "pointer" }}>
                  Đăng ký
                </span>
              ),
              key: "logout",
            },
          ]
        : [
            {
              label: <Link to="/login">Đăng nhập</Link>,
              key: "login",
            },
            {
              label: <Link to="/register">Đăng ký</Link>,
              key: "register",
            },
          ],
    },
  ];

  return (
    <Menu
      theme="light"
      mode="horizontal"
      selectedKeys={[current]}
      onClick={handleMenuClick}
      items={menuItems}
    />
  );
};

export default Header;
