const TaskCard = ({
  task,
  col,
  moveTask,
  handleDelete,
  handleEdit
}) => {
    

  return (

    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition flex flex-col justify-between min-h-[160px]">

      {/* CONTENIDO */}
      <div>

        <h5 className="font-bold text-gray-800 text-base">
          {task.title}
        </h5>

        <p className="text-gray-500 text-sm mt-1 mb-3 leading-relaxed">
          {task.description}
        </p>

        {/* FECHA */}
        {task.dueDate && (

          <div className="mb-3 flex items-center gap-1.5 text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-md w-max">

            📅 Vence:{' '}

            {
              new Date(task.dueDate)
                .toLocaleDateString()
            }

          </div>

        )}

      </div>

      {/* BOTONES */}
      <div className="flex justify-between items-center text-xs pt-3 border-t border-gray-50">

        <div className="flex gap-2">

          {col !== 'Pendiente' && (

            <button
              onClick={() =>
                moveTask(
                  task.id,
                  col === 'Completado'
                    ? 'En Progreso'
                    : 'Pendiente'
                )
              }
              className="text-indigo-600 hover:text-indigo-800 font-bold transition cursor-pointer"
            >
              ◀ Volver
            </button>

          )}

          {col !== 'Completado' && (

            <button
              onClick={() =>
                moveTask(
                  task.id,
                  col === 'Pendiente'
                    ? 'En Progreso'
                    : 'Completado'
                )
              }
              className="text-indigo-600 hover:text-indigo-800 font-bold transition cursor-pointer"
            >
              Avanzar ▶
            </button>

          )}

        </div>

      <div className="flex gap-3">

        <button
             onClick={() => handleEdit(task)}
             className="text-amber-500 hover:text-amber-700 font-bold transition cursor-pointer"
             >
             ✏ Editar
        </button>

        <button
             onClick={() => handleDelete(task.id)}
             className="text-red-500 hover:text-red-700 font-bold transition cursor-pointer"
             >
              Eliminar
        </button>

    </div>

      </div>

    </div>
  );
};

export default TaskCard;