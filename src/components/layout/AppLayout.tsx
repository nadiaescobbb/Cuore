import { Outlet } from "react-router-dom";
import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import WhatsAppButton from "./WhatsAppButton/WhatsAppButton";
import ScrollToHash from "./ScrollToHash";
import RouteMetadata from "./RouteMetadata";

export default function AppLayout() {
  return (
    <>
      <ScrollToHash />
      <RouteMetadata />
      <Header />
      <div id="main-content">
        <Outlet />
      </div>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
