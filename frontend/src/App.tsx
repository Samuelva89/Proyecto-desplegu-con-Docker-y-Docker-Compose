import React, { useState, useEffect } from "react";
import { TaskStatus } from "./Task";
import type { Task } from "./Task";
import TaskList from "./components/TaskList";
import AddTask from "./components/AddTask";
import {
  getTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
} from "./services/api";
import "./App.css";

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await getTasks();
        // Verificamos si la respuesta de la API es realmente un arreglo
        if (Array.isArray(data)) {
          setTasks(data);
        } else {
          // Si no es un arreglo, dejamos las tareas como un arreglo vacío para evitar errores.
          console.warn("La API no devolvió un arreglo. Se recibió:", data);
          setTasks([]);
        }
      } catch (error) {
        console.error("Error al obtener las tareas:", error);
        setTasks([]); // En caso de error de red, también aseguramos un arreglo vacío.
      }
    };
    fetchTasks();
  }, []);

  const handleAddTask = async (title: string, description: string) => {
    const newTask = await createTask({ title, description });
    setTasks([...tasks, newTask]);
  };

  const handleUpdateTaskStatus = async (id: string, status: TaskStatus) => {
    const updatedTask = await updateTaskStatus(id, status);
    setTasks(tasks.map((task) => (task.id === id ? updatedTask : task)));
  };

  const handleDeleteTask = async (id: string) => {
    await deleteTask(id);
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="App">
      <h1>Todo App</h1>
      <AddTask onAddTask={handleAddTask} />
      <TaskList
        tasks={tasks}
        onUpdateStatus={handleUpdateTaskStatus}
        onDelete={handleDeleteTask}
      />
    </div>
  );
};

export default App;
