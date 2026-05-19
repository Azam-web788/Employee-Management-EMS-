import { useSelector } from "react-redux";
import Sidebar from "../../component/sidebar";
import { Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Employee() {
  const user = useSelector((state) => state.app.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  if (!user) return null; 

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
