import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {

  // Verificamos si existe sesión
  const session = localStorage.getItem('user_session');

  // Si no hay sesión → redirigir
  if (!session) {
    return <Navigate to="/login" replace />;
  }

  // Si existe sesión → mostrar rutas protegidas
  return <Outlet />;
};

export default ProtectedRoute;