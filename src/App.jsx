import { useState } from "react"
import StudentForm from "./components/StudentForm"
import StudentList from "./components/StudentList"

function App() {

  const [students,setStudents] = useState([]);
  const [showList,setShowList] = useState(false);

  function addStudent(newStudent){
    setStudents([...students,newStudent]);
  }

  function handleView(){
    setShowList(true);
    
  }

  return (
    <>

    <h1>Student Management System</h1>

    <StudentForm onAddStudent={addStudent} />
    <br /><br />

    <button onClick={handleView}>
      View Student
    </button>

    {showList && (
      <StudentList students={students} />
    )}
      
    </>
  )
}

export default App
