import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import DishDetails from "./components/DishDetails";
import ReservationConfirmation from "./components/ReservationConfirmation";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dish/:id" element={<DishDetails />} />
        <Route path="/reservation/confirmation" element={<ReservationConfirmation />} />
      </Routes>
    </BrowserRouter>
  );
}
