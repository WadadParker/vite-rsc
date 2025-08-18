import Counter from "./Counter"

function App() {
  console.log("This log will be both on server & browser", typeof window)
  return (
    <div>
      <h1 className=' text-4xl text-red-600 text-center'>Vite + RSC</h1>
      <Counter />
    </div>
  )
}

export default App
