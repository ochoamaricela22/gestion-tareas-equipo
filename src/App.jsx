import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Tablero from './pages/Tablero';
import ProtectedRoute from './routes/ProtectedRoute';
import MainLayout from './layouts/MainLayout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta Pública */}
        <Route path="/login" element={<Login />} />

        {/* Rutas Protegidas (Requieren LocalStorage) */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/tablero" element={<Tablero />} />
          </Route>
        </Route>

        {/* Redirección automática si la ruta no existe */}
        <Route path="*" element={<Navigate to="/tablero" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
