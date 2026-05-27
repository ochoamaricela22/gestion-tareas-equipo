import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';

import { taskService } from '../services/taskService';

import TaskForm from '../components/TaskForm';
import TaskColumn from '../components/TaskColumn';

const Tablero = () => {

  let session = { department: 'Desarrollo' };

  try {

    const storedSession =
      localStorage.getItem('user_session');

    if (storedSession) {
      session = JSON.parse(storedSession);
    }

  } catch (error) {

    console.error(error);

  }

  const userDept = session.department;

  // ESTADOS
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [loading, setLoading] = useState(true);

  // COLUMNAS
  const columns = [
    'Pendiente',
    'En Progreso',
    'Completado'
  ];

  // CARGAR TAREAS
  const loadTasks = async () => {

    try {

      setLoading(true);

      const data =
        await taskService.getAllTasks();

      if (Array.isArray(data)) {
        setTasks(data);
      } else {
        setTasks([]);
      }

    } catch (error) {

      console.error(error);

      Swal.fire(
        'Error',
        'No se pudieron cargar las tareas',
        'error'
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // CREAR TAREA
  const handleAddTask = async (e) => {

    e.preventDefault();

    if (
      !title.trim() ||
      !description.trim() ||
      !dueDate
    ) {
      Swal.fire(
        'Atención',
        'Completa todos los campos',
        'warning'
      );
      return;
    }

    const newTaskData = {
      title,
      description,
      status: 'Pendiente',
      department: userDept,
      dueDate
    };

    try {

      const createdTask =
        await taskService.createTask(newTaskData);

      setTasks(prev => [...prev, createdTask]);

      setTitle('');
      setDescription('');
      setDueDate('');

      Swal.fire({
        icon: 'success',
        title: '¡Tarea creada!',
        timer: 1500,
        showConfirmButton: false
      });

    } catch (error) {

      console.error(error);

      Swal.fire(
        'Error',
        'No se pudo crear la tarea',
        'error'
      );
    }
  };

  // MOVER TAREA
  const moveTask = async (id, newStatus) => {

    const taskToUpdate =
      tasks.find(task => task.id === id);

    if (!taskToUpdate) return;

    try {

      const updatedTask = {
        ...taskToUpdate,
        status: newStatus
      };

      await taskService.updateTask(
        id,
        updatedTask
      );

      setTasks(prev =>
        prev.map(task =>
          task.id === id
            ? updatedTask
            : task
        )
      );

    } catch (error) {

      console.error(error);

      Swal.fire(
        'Error',
        'No se pudo mover la tarea',
        'error'
      );
    }
  };
  

  // ELIMINAR
  const handleDelete = (id) => {

    Swal.fire({
      title: '¿Estás seguro?',
      text: 'La tarea será eliminada',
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

          setTasks(prev =>
            prev.filter(task => task.id !== id)
          );

          Swal.fire(
            '¡Eliminada!',
            'La tarea fue eliminada',
            'success'
          );

        } catch (error) {

          console.error(error);

          Swal.fire(
            'Error',
            'No se pudo eliminar la tarea',
            'error'
          );
        }
      }
    });
  };

  // FILTRAR
  const myDeptTasks = tasks.filter(
    task => task.department === userDept
  );

  return (

    <div className="space-y-8 max-w-7xl mx-auto px-4 py-6">

      {/* FORMULARIO */}
      <TaskForm
        title={title}
        setTitle={setTitle}
        description={description}
        setDescription={setDescription}
        dueDate={dueDate}
        setDueDate={setDueDate}
        handleAddTask={handleAddTask}
        userDept={userDept}
      />

      {/* LOADING */}
      {loading ? (

        <div className="text-center py-10 font-medium text-gray-500">
          Cargando tareas...
        </div>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {columns.map(col => {

            const filteredTasks =
              myDeptTasks.filter(
                task => task.status === col
              );

            return (

              <TaskColumn
                key={col}
                col={col}
                filteredTasks={filteredTasks}
                moveTask={moveTask}
                handleDelete={handleDelete}
              />

            );
          })}

        </div>

      )}

    </div>
  );
};

export default Tablero;