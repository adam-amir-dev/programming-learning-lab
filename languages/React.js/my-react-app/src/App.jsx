import Button from "../exercise/exercise-3/VariantButtons";
function App() {
  return (
    <>
      <div>
        <Button label="Login" onClick={handleLogin}/>
        <Button label="danger" variant="danger"/>
        <Button label="success" variant="success"/>
      </div>
    </>
  )
}

export default App;