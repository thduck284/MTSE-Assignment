import { Outlet, useLocation } from "react-router-dom";
import GuestHeader from "./components/context/layout/guest-header";
import UserHeader from "./components/context/layout/user-header"; 
import axios from "./util/axios.customize";
import { useContext, useEffect } from "react";
import { AuthContext } from "./components/context/auth.context";
import { Spin } from "antd";

function App() {
  const { auth, setAuth, appLoading, setAppLoading } = useContext(AuthContext);
  const location = useLocation();

  useEffect(() => {
    const fetchAccount = async () => {
      setAppLoading(true);
      const res = await axios.get("/v1/api/user");
      if (res && !res.message) {
        setAuth({
          isAuthenticated: true,
          user: {
            email: res.email,
            name: res.name,
          },
        });
      }
      setAppLoading(false);
    };
    fetchAccount();
  }, [setAuth, setAppLoading]);

  // 🟢 Ẩn Header ở trang login/register/forgot-password
  const hideHeaderRoutes = ["/login", "/register", "/forgot-password"];
  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);

  return (
    <div>
      {appLoading ? (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
          }}
        >
          <Spin />
        </div>
      ) : (
        <>
          {!shouldHideHeader &&
            (auth.isAuthenticated ? <UserHeader /> : <GuestHeader />)}
          <Outlet />
        </>
      )}
    </div>
  );
}

export default App;
