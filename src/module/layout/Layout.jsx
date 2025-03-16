import React from "react";
import { Outlet } from "react-router-dom";
import HeaderBar from "../header/HeaderBar";
import Footer from "../footer/Footer";

const Layout = () => {
  return (
    <>
      <HeaderBar />
      <Outlet />
      {/* <Footer /> */}
    </>
  );
};

export default Layout;
