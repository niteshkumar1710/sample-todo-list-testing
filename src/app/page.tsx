'use client'

import dynamic from 'next/dynamic';

const TodoPage = dynamic(() => import('@/modules/todos/pages/TodoPage'), {
  loading: () => <div>Loading...</div>,
});

export default function HomePage() {
  return <TodoPage />;
}