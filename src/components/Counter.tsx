"use client";  // mark this module as a client component
import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button 
      className="px-4 py-2 mt-4 font-medium text-white bg-blue-500 rounded"
      onClick={() => setCount(c => c + 1)}
    >
      You clicked {count} times
    </button>
  );
}
