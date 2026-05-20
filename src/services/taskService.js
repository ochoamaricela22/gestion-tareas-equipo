import axios from 'axios';

// URL base provisional. Aquí pegaremos el enlace de MockAPI mañana.
const API_BASE_URL = 'https://664b4be335bb1d85fa652d88.mockapi.io/api/v1'; 

/**
 * Servicio encargado de gestionar las peticiones HTTP de la aplicación
 * siguiendo las buenas prácticas de modularidad.
 */
export const taskService = {
  
  // 1. OBTENER TODAS LAS TAREAS
  getAllTasks: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/tasks`);
      return response.data;
    } catch (error) {
      console.error("Error al obtener las tareas:", error);
      throw error;
    }
  },

  // 2. CREAR UNA NUEVA TAREA
  createTask: async (taskData) => {
    try {
      // taskData contendrá: title, description, status, department, etc.
      const response = await axios.post(`${API_BASE_URL}/tasks`, taskData);
      return response.data;
    } catch (error) {
      console.error("Error al crear la tarea:", error);
      throw error;
    }
  },

  // 3. ACTUALIZAR UNA TAREA EXISTENTE (Cambiar estado, editar textos)
  updateTask: async (id, updatedData) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/tasks/${id}`, updatedData);
      return response.data;
    } catch (error) {
      console.error(`Error al actualizar la tarea con ID ${id}:`, error);
      throw error;
    }
  },

  // 4. ELIMINAR UNA TAREA
  deleteTask: async (id) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/tasks/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error al eliminar la tarea con ID ${id}:`, error);
      throw error;
    }
  }
};