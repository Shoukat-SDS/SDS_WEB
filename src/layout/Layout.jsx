import React from "react";
import Navbar from "./../components/Navbar";
import Footer from "./../components/Footer";
import BackToTop from "./../components/BackToTop";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
};

export default Layout;
