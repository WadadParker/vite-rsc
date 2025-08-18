import { Suspense } from 'react';
import './index.css'

import Todo from './components/Todo';

async function App() {
  console.log("This log will be on server", typeof window)
  return (
    <div>
      <h1 className=' text-4xl text-red-600 text-center'>Vite + RSC</h1>
      <Suspense fallback={
          <div className="p-6 text-center">
            <div className="mx-auto h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-transparent" />
            <p className="mt-2 text-sm text-gray-500">Loading todo…</p>
          </div>
        }>
        <Todo />
      </Suspense>
    </div>
  )
}

export default App
