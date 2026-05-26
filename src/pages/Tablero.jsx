import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
// Importamos el servicio de Axios que creamos ayer
import { taskService } from '../services/taskService';

const Tablero = () => {
  const session = JSON.parse(localStorage.getItem('user_session')) || { department: 'Desarrollo' };
  const userDept = session.department;

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true); // Estado para mostrar que está cargando

  // 1. CARGAR TAREAS REALES DESDE LA API
  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await taskService.getAllTasks();
      setTasks(data);
    } catch (error) {
      Swal.fire('Error', 'No se pudieron cargar las tareas de la API', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // 2. AGREGAR NUEVA TAREA A LA API
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const newTaskData = {
      title,
      description,
      status: 'Pendiente',
      department: userDept // Se asigna automáticamente el departamento del usuario logueado
    };

    try {
      await taskService.createTask(newTaskData);
      setTitle('');
      setDescription('');
      loadTasks(); // Recargamos la lista desde la API para ver la nueva tarea
      
      Swal.fire({
        icon: 'success',
        title: '¡Tarea creada!',
        text: 'La tarea se guardó en el servidor.',
        timer: 1500,
        showConfirmButton: false
      });
    } catch (error) {
      Swal.fire('Error', 'No se pudo crear la tarea', 'error');
    }
  };

  // 3. CAMBIAR ESTADO (MOVER TAREA) EN LA API
  const moveTask = async (id, newStatus) => {
    // Buscamos la tarea actual para no perder sus datos
    const taskToUpdate = tasks.find(t => t.id === id);
    if (!taskToUpdate) return;

    try {
      await taskService.updateTask(id, { ...taskToUpdate, status: newStatus });
      loadTasks(); // Recargamos para ver el cambio reflejado en las columnas
    } catch (error) {
      Swal.fire('Error', 'No se pudo mover la tarea', 'error');
    }
  };

  // 4. ELIMINAR TAREA DE LA API
  const handleDelete = (id) => {
    Swal.fire({
      title: '¿Estás seguro?',
      text: "¡La tarea se borrará permanentemente del servidor!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#4f46e5',
      cancelButtonColor: '#ef4444',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await taskService.deleteTask(id);
          loadTasks(); // Recargamos la lista
          Swal.fire('¡Eliminada!', 'La tarea ha sido borrada.', 'success');
        } catch (error) {
          Swal.fire('Error', 'No se pudo eliminar la tarea', 'error');
        }
      }
    });
  };

  // Filtrar tareas por departamento del usuario
  const myDeptTasks = tasks.filter(task => task.department === userDept);
  const columns = ['Pendiente', 'En Progreso', 'Completado'];

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 py-6">
      {/* Formulario */}
      <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Crear Nueva Tarea para {userDept}</h3>
        <form onSubmit={handleAddTask} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Título</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-gray-200 shadow-sm p-3 bg-gray-50 focus:outline-indigo-500 focus:bg-white text-sm transition"
              placeholder="Ej: Corregir bugs"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Descripción</label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-gray-200 shadow-sm p-3 bg-gray-50 focus:outline-indigo-500 focus:bg-white text-sm transition"
              placeholder="Ej: Revisar consola"
            />
          </div>
          <button type="submit" className="bg-indigo-600 text-white p-3 rounded-xl font-bold hover:bg-indigo-700 transition text-sm shadow-md h-12 cursor-pointer">
            + Añadir Tarea
          </button>
        </form>
      </div>

      {/* Cargando... */}
      {loading ? (
        <div className="text-center py-10 font-medium text-gray-500">Cargando tareas desde el servidor...</div>
      ) : (
        /* Renderizado de Columnas */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map(col => (
            <div key={col} className="bg-slate-50 p-5 rounded-2xl min-h-[450px] flex flex-col border border-gray-100">
              <div className="flex justify-between items-center mb-5">
                <h4 className="font-bold text-slate-700 uppercase tracking-wider text-xs">{col}</h4>
                <span className="bg-indigo-50 text-indigo-600 text-xs px-2.5 py-1 rounded-full font-bold shadow-sm">
                  {myDeptTasks.filter(t => t.status === col).length}
                </span>
              </div>

              {/* Lista de Tarjetas */}
              <div className="space-y-4 flex-1 overflow-y-auto">
                {myDeptTasks.filter(t => t.status === col).map(task => (
                  <div key={task.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition flex flex-col justify-between min-h-[140px]">
                    <div>
                      <h5 className="font-bold text-gray-800 text-base">{task.title}</h5>
                      <p className="text-gray-500 text-sm mt-1 mb-4 leading-relaxed">{task.description}</p>
                    </div>
                    
                    <div className="flex justify-between items-center text-xs pt-3 border-t border-gray-50">
                      <div className="flex gap-2">
                        {col !== 'Pendiente' && (
                          <button onClick={() => moveTask(task.id, col === 'Completado' ? 'En Progreso' : 'Pendiente')} className="text-indigo-600 hover:text-indigo-800 font-bold transition cursor-pointer">
                            ◀ Volver
                          </button>
                        )}
                        {col !== 'Completado' && (
                          <button onClick={() => moveTask(task.id, col === 'Pendiente' ? 'En Progreso' : 'Completado')} className="text-indigo-600 hover:text-indigo-800 font-bold transition cursor-pointer">
                            Avanzar ▶
                          </button>
                        )}
                      </div>
                      <button onClick={() => handleDelete(task.id)} className="text-red-500 hover:text-red-700 font-bold transition cursor-pointer">
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Tablero;