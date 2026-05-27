const TaskForm = ({
  title,
  setTitle,
  description,
  setDescription,
  dueDate,
  setDueDate,
  handleAddTask,
  userDept
}) => {

  return (

    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">

      <h3 className="text-xl font-bold text-gray-800 mb-4">
        Crear Nueva Tarea para {userDept}
      </h3>

      <form
        onSubmit={handleAddTask}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
      >

        {/* TÍTULO */}
        <div>

          <label className="block text-sm font-semibold text-gray-600 mb-1">
            Título
          </label>

          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ej: Corregir bugs"
            className="w-full rounded-xl border border-gray-200 shadow-sm p-3 bg-gray-50 focus:outline-indigo-500 focus:bg-white text-sm transition"
          />

        </div>

        {/* DESCRIPCIÓN */}
        <div>

          <label className="block text-sm font-semibold text-gray-600 mb-1">
            Descripción
          </label>

          <input
            type="text"
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ej: Revisar consola"
            className="w-full rounded-xl border border-gray-200 shadow-sm p-3 bg-gray-50 focus:outline-indigo-500 focus:bg-white text-sm transition"
          />

        </div>

        {/* FECHA */}
        <div>

          <label className="block text-sm font-semibold text-gray-600 mb-1">
            Vence el
          </label>

          <input
            type="date"
            required
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full rounded-xl border border-gray-200 shadow-sm p-3 bg-gray-50 focus:outline-indigo-500 focus:bg-white text-sm transition text-gray-700"
          />

        </div>

        {/* BOTÓN */}
        <button
          type="submit"
          className="bg-indigo-600 text-white p-3 rounded-xl font-bold hover:bg-indigo-700 transition text-sm shadow-md h-12 cursor-pointer w-full"
        >
          + Añadir Tarea
        </button>

      </form>

    </div>
  );
};

export default TaskForm;