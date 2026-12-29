import { useLocation, useNavigate, Outlet } from "react-router-dom";
import { House, Info, Headset } from "lucide-react";
import "./MainPage.css";

function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const isActive = location.pathname;

  return (
    <>
      <Outlet />


      <div className="button-bar">
        <span className="buttons">
          <button
            className={`home-page ${isActive === "/mainpage" ? "active" : ""}`}
            onClick={() => navigate("/mainpage")}
          >
            <House />
          </button>

          <button
            className={`info-page ${isActive === "/info" ? "active" : ""}`}
            onClick={() => navigate("/info")}
          >
            <Info />
          </button>

          <button className="sub-page">
            <Headset />
          </button>
        </span>
      </div>
    </>
  );
}

export default Layout;
