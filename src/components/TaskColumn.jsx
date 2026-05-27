import TaskCard from './TaskCard';

const TaskColumn = ({
  col,
  filteredTasks,
  moveTask,
  handleDelete,
  handleEdit
}) => {

  return (

    <div className="bg-slate-50 p-5 rounded-2xl min-h-[350px] flex flex-col border border-gray-100">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-5">

        <h4 className="font-bold text-slate-700 uppercase tracking-wider text-xs">
          {col}
        </h4>

        <span className="bg-indigo-50 text-indigo-600 text-xs px-2.5 py-1 rounded-full font-bold shadow-sm">
          {filteredTasks.length}
        </span>

      </div>

      {/* LISTA */}
      <div className="space-y-4 flex-1 overflow-y-auto">

        {/* EMPTY STATE */}
        {filteredTasks.length === 0 && (
          <p className="text-gray-400 text-sm text-center mt-10">
            No hay tareas
          </p>
        )}

        {/* TARJETAS */}
        {filteredTasks.map(task => (

          <TaskCard
            key={task.id}
            task={task}
            col={col}
            moveTask={moveTask}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
          />

        ))}

      </div>

    </div>
  );
};

export default TaskColumn;