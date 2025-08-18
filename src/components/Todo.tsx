"use client"

import { use } from "react";
import Counter from "./Counter";

export type TodoData = {
    id: number;
    title: string;
    completed: boolean;
}

const todoPromise: Promise<TodoData> = fetch('https://jsonplaceholder.typicode.com/todos/1', {
    cache: 'no-store' // dynamic each request; omit for default caching
  }).then(response => response.json()).then( data => new Promise(result => setTimeout(()=> result(data), 1500)))

const Todo = () => {
 const data = use(todoPromise);
  return (
    <div className="mx-auto mt-4 max-w-md rounded-lg border p-4">
      <h2 className="text-lg font-semibold">Todo {data.id}</h2>
      <p className="mt-1">Title: {data.title}</p>
      <p><b>Completed:</b>: {data.completed?"True":"False"}</p>
      <Counter />
    </div>
  )
}

export default Todo