import React, { useState } from 'react';
import { useTodoStore } from '../store/useTodoStore';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

const AddTodoForm: React.FC = () => {
  const [newTodo, setNewTodo] = useState('');
  const { addTodo } = useTodoStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodo.trim() === '') return;

    addTodo(newTodo);
    setNewTodo('');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <Input
        type="text"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1"
      />
      <Button type="submit" className="add-button">
        Add Todo
      </Button>
    </form>
  );
};

export default AddTodoForm;