import { create } from 'zustand';
import { Todo } from '@/types';

interface TodoStore {
  todos: Todo[];
  addTodo: (text: string) => void;
  deleteTodo: (id: number) => void;
  toggleComplete: (id: number) => void;
}

export const useTodoStore = create<TodoStore>((set) => ({
  todos: [],
  
  addTodo: (text: string) => set((state) => ({
    todos: [
      ...state.todos,
      {
        id: Date.now(),
        text: text.trim(),
        completed: false,
      },
    ],
  })),
  
  deleteTodo: (id: number) => set((state) => ({
    todos: state.todos.filter((todo) => todo.id !== id),
  })),
  
  toggleComplete: (id: number) => set((state) => ({
    todos: state.todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ),
  })),
}));