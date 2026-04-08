import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { useCollection } from "../hooks/UseCollection";

interface Task {
  id?: string;
  text: string;
  done: boolean;
}

interface TasksContextType {
  tasks: Task[];
  loading: boolean;
  addTask: (text: string) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string, done: boolean) => void;
  updateTask: (id: string, text: string) => void;
}

const TasksContext = createContext<TasksContextType>({
  tasks: [],
  loading: true,
  addTask: () => {},
  deleteTask: () => {},
  toggleTask: () => {},
  updateTask: () => {},
});

export const TasksProvider = ({ children }: { children: ReactNode }) => {
  const { data, loading, add, remove, update } = useCollection("tasks");

  // ➕ crear tarea
  const addTask = (text: string) => {
    add({
      text,
      done: false,
    });
  };

  // ❌ eliminar
  const deleteTask = (id: string) => {
    remove(id);
  };

  // 🔄 toggle done
  const toggleTask = (id: string, done: boolean) => {
    update(id, { done: !done });
  };

  // ✏️ editar texto
  const updateTask = (id: string, text: string) => {
    update(id, { text });
  };

  return (
    <TasksContext.Provider
      value={{
        tasks: data,
        loading,
        addTask,
        deleteTask,
        toggleTask,
        updateTask,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => useContext(TasksContext);