import React, { useContext, useState } from "react";
import { HomeOutlined, UsergroupAddOutlined, SettingOutlined } from "@ant-design/icons";
import { Menu } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../auth.context";

const UserHeader = () => {
  const navigate = useNavigate();
  const { auth, setAuth } = useContext(AuthContext);
  const [current, setCurrent] = useState("home");

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    setAuth({
      isAuthenticated: false,
      user: { email: "", name: "" },
    });
    navigate("/login");
  };

  return (
    <Menu
      mode="horizontal"
      selectedKeys={[current]}
      onClick={(e) => setCurrent(e.key)}
      items={[
        {
          label: <Link to="/home">Home</Link>,
          key: "home",
          icon: <HomeOutlined />,
        },
        {
          label: <Link to="/user">Users</Link>,
          key: "user",
          icon: <UsergroupAddOutlined />,
        },
        {
          label: `Welcome ${auth?.user?.name || ""}`,
          key: "account",
          icon: <SettingOutlined />,
          children: [
            {
              label: (
                <span onClick={handleLogout} style={{ cursor: "pointer" }}>
                  Đăng xuất
                </span>
              ),
              key: "logout",
            },
          ],
        },
      ]}
    />
  );
};

export default UserHeader;
