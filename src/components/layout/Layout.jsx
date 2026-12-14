import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Preloader from "./Preloader";
import Cursor from "./Cursor";

export default function Layout() {
  const { pathname } = useLocation();
  return (
    <>
      <Preloader />
      <Cursor />
      <Navbar />
      <main key={pathname} id="top">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
