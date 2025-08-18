import './index.css'
import Counter from "./Counter"

async function App() {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos/1', {
    cache: 'no-store' // dynamic each request; omit for default caching
  });
  const todo = await res.json();
  console.log("This log will be both on server & browser", typeof window)
  return (
    <div>
      <h1 className=' text-4xl text-red-600 text-center'>Vite + RSC</h1>
      <pre>{JSON.stringify(todo, null, 2)}</pre>
      <Counter />
    </div>
  )
}

export default App
