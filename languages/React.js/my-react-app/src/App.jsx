import StudentCard from "../exercises/example";

function App() {
  return (
    <>
    <div>
      <h3>Expense</h3>
      <StudentCard 
        studentName="Muhmammad"
        age={23}
        course="Software Engineering" 
        grades={[20,30,40,50,100]}
      />
    </div>
    </>
  );
}


export default App
