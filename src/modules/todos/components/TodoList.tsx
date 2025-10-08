import React from 'react';
import { useTodoStore } from '../store/useTodoStore';
import TodoItem from './TodoItem';

const TodoList: React.FC = () => {
  const { todos } = useTodoStore();

  if (todos.length === 0) {
    return (
      <div className="todos">
        <p className="no-todos">No todos yet. Add some!</p>
      </div>
    );
  }

  return (
    <div className="todos">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;