import Converter from './Converter'

function App() {
  return (
    <>
      <h1>Converter</h1>
        <Converter baseCurrency="USD" currency="EUR" amount={100} rate={1.23}/>
    </>
  )
}

export default App
