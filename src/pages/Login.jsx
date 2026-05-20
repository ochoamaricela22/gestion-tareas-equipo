import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [department, setDepartment] = useState('Desarrollo');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username.trim()) return;

    // Guardamos los datos en LocalStorage para simular la persistencia de la sesión
    localStorage.setItem('user_session', JSON.stringify({ username, department }));
    
    // Redirigimos automáticamente al panel de tareas
    navigate('/tablero');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-md max-w-md w-full space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">Ingreso al Sistema</h2>
          <p className="text-sm text-gray-500 mt-1">Gestiona las tareas de tu equipo</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Nombre de Usuario</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2.5 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm"
              placeholder="Ej: maricela_dev"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700">Departamento</label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2.5 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm"
            >
              <option value="Desarrollo">Desarrollo</option>
              <option value="Diseño">Diseño</option>
              <option value="Marketing">Marketing</option>
            </select>
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-indigo-600 text-white p-2.5 rounded-md font-medium hover:bg-indigo-700 transition-colors shadow-sm text-sm"
          >
            Ingresar al Panel
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;