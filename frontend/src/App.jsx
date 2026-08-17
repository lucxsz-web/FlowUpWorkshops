import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ColaboradoresPage from "./pages/ColaboradoresPage";
import WorkshopsPage from "./pages/WorkshopsPage";
import WorkshopDetailPage from "./pages/WorkshopDetailPage";
import "./App.css";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="page">
        <Routes>
          <Route path="/" element={<Navigate to="/colaboradores" replace />} />
          <Route path="/colaboradores" element={<ColaboradoresPage />} />
          <Route path="/workshops" element={<WorkshopsPage />} />
          <Route path="/workshops/:id" element={<WorkshopDetailPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

function NotFound() {
  return (
    <div className="state-block">
      <p className="state-block__title">Página não encontrada</p>
      <p className="state-block__detail">Volte para a lista de colaboradores ou workshops.</p>
    </div>
  );
}
