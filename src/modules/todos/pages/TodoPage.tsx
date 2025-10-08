'use client'

import React from 'react';
import AddTodoForm from '../components/AddTodoForm';
import TodoList from '../components/TodoList';

const TodoPage: React.FC = () => {
  return (
    <div className="container">
      <h1>Todo App</h1>
      <AddTodoForm />
      <TodoList />
    </div>
  );
};

export default TodoPage;