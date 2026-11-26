import { Route, Routes } from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";

import Home from "../pages/Home/Home";
import Jewelry from "../pages/Jewelry/Jewelry";
import Relojeria from "../pages/Watches/Relojeria";
import Workshop from "../pages/Workshop/Workshop";
import Christmas from "../pages/Christmas/Christmas";
import GoldPurchase from "../pages/GoldPurchase/GoldPurchase";

function NotFound() {
  return <h1>Página no encontrada</h1>;
}

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/joyeria" element={<Jewelry />} />
         <Route path="/relojeria" element={<Relojeria />} />
        <Route path="/taller" element={<Workshop />} />
        <Route path="/navidad" element={<Christmas />} />
        <Route path="/compramos-oro" element={<GoldPurchase />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
