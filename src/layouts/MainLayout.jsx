import { useNavigate, Outlet } from 'react-router-dom';

const MainLayout = () => {
  const navigate = useNavigate();
  
  // Recuperamos la sesión o ponemos datos por defecto si algo falla
  const session = JSON.parse(localStorage.getItem('user_session')) || { username: 'Usuario', department: 'General' };

  const handleLogout = () => {
    // Limpiamos los datos guardados al cerrar sesión
    localStorage.removeItem('user_session');
    // Retornamos de inmediato a la pantalla de acceso
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Barra superior requerida por la regla de negocio */}
      <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center border-b border-gray-200">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-gray-800">Gestión de Tareas de Equipo</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Usuario: <span className="font-semibold text-indigo-600">{session.username}</span> | 
            Departamento: <span className="font-semibold text-gray-700"> {session.department}</span>
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors duration-200"
        >
          Cerrar sesión
        </button>
      </header>

      {/* Aquí es donde React Router inyectará las páginas hijas, como el Tablero */}
      <main className="flex-1 p-6 max-w-7xl w-full mx-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;