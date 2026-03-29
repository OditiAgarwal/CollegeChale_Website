import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Layout = () => (
  <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
    <ScrollToTop />
    <Navbar />
    <Outlet />
    <Footer />
  </div>
);

export default Layout;