import { Outlet } from "react-router-dom";
import { Navbar } from "../Navbar/Navbar";
import { useAuth } from "../../AuthContext";
import { Suspense } from "react";

export const Layout = () => {
  const { isAuth } = useAuth();
  return (
    <>
      {isAuth && <Navbar />}
      
      <Suspense fallback={<div>Loadinf...</div>}>
        <Outlet />
      </Suspense>
    </>
  );
};
