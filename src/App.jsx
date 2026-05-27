import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Tablero from './pages/Tablero';
import MainLayout from './layouts/MainLayout';
import ProtectedRoute from './routes/ProtectedRoute';

function App() {

  return (
    <BrowserRouter>

      <Routes>

        {/* Ruta pública */}
        <Route path="/login" element={<Login />} />

        {/* Rutas protegidas */}
        <Route element={<ProtectedRoute />}>

          <Route element={<MainLayout />}>

            <Route path="/" element={<Tablero />} />

          </Route>

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;

