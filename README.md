# Workspace - Gestor de Tareas y Productividad

Aplicación Web (SPA) desarrollada en React para la gestión eficiente y el seguimiento de tareas diarias de un equipo de trabajo corporativo, organizada por departamentos y estados de flujo.

## 🚀 Stack Tecnológico Utilizado

* **Framework:** React.js (inicializado con Vite)
* **Enrutamiento:** `react-router-dom` (Manejo de rutas públicas y privadas protegidas)
* **Estado y Efectos:** Hooks nativos de React (`useState`, `useEffect`)
* **Interacciones y Alertas:** SweetAlert2 (Ventanas emergentes de confirmación y feedback)
* **Estilos:** Tailwind CSS (Diseño responsive completo y componentes estilizados)
* **Persistencia:** Simulación de sesión persistente vía `LocalStorage`

---

## 🛠️ Reglas de Negocio Implementadas

1.  **Módulo de Ingreso Seguro:** Inicio de sesión simulado guardando el "Nombre de Usuario" y el "Departamento" (Desarrollo, Diseño, Marketing). Protección estricta de rutas mediante un componente `ProtectedRoute` que fuerza la redirección al `/login` si no existe una sesión activa.
2.  **Consumo de API RESTful (CRUD Completo):** Sincronización asíncrona mediante Axios con una entidad "Tarea" que maneja campos de `id`, `titulo`, `descripcion`, `fechaVencimiento` y `estado`.
3.  **Confirmación de Seguridad:** Flujo obligatorio con SweetAlert2 para verificar que el usuario desea eliminar una tarea antes de disparar la petición `DELETE` al servidor, seguido de una alerta de éxito.
4.  **Criterios de Excelencia (Factor 2):** Architecture modular segmentada (`components`, `pages`, `services`), filtrado reactivo del lado del cliente por estado y departamento en tiempo real, e indicación visual de carga mediante un Spinner animado de Tailwind CSS.

---

## 💻 Instrucciones para Ejecución Local

Sigue estos pasos para clonar el repositorio y ejecutar el entorno de desarrollo en tu máquina local:

### 1. Clonar el repositorio
```bash
git clone [https://github.com/ochoamaricela22/gestion-tareas-equipo.git](https://github.com/ochoamaricela22/gestion-tareas-equipo.git)
cd gestion-tareas-equipo
