import { useState } from 'react'
 
const App = () => {
  const [counter, setCounter] = useState(0)
 
  const incremento = () => setCounter(counter+  1)

  const reseteo = () => setCounter(0)

  const decremento = () => setCounter(counter -1)

  console.log('renderizando...',counter);
 
  return(
    <div>
      <div>{counter}</div>
      <button onClick={incremento}>
        incrementa
      </button>
      <button onClick={reseteo}>
      resetear
      </button>
      <button onClick={decremento}>
        Decremento
      </button>
    </div>
  )
}
 
export default App


