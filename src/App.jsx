import { useState } from 'react'
import UserData from './api'
import ProductList from './productApi'
function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <ProductList/>
    </div>
  )
}

export default App
