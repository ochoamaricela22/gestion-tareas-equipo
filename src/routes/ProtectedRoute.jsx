import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // Verificamos si existe la sesión en el LocalStorage
  const session = JSON.parse(localStorage.getItem('user_session'));

  // Si no existe, bloqueamos el paso y redirigimos al login
  if (!session || !session.username) {
    return <Navigate to="/login" replace />;
  }

  // Si existe, dejamos pasar al usuario a las rutas hijas
  return <Outlet />;
};

export default ProtectedRoute;