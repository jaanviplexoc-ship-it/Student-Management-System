//App.jsx

import { useState,useEffect } from "react"
import StudentForm from "./components/StudentForm"
import StudentList from "./components/StudentList"
import "./App.css";

function App() {

  const [students,setStudents] = useState([]);
  const [showList,setShowList] = useState(false);
  const [totalStudents,setTotalStudents] = useState(0);
  const [selectedStudent,setSelectedStudent] = useState(null);

  useEffect(()=>{
    setTotalStudents(students.length);
  },[students])

  function addStudent(newStudent){
    setStudents([...students,newStudent]);
  }

  function handleView(){
    setShowList(true);
  }

  function removeStudent(rollno){
    setStudents(students.filter((student) => student.rollno !== rollno)
    );
  }

  //edit button click action

  function editStudent(student){
    setSelectedStudent(student);
  }

  function updateStudent(updatedStudent){
    setStudents(
      students.map((student) => {
        if(student.rollno === updatedStudent.rollno){
          return updatedStudent;
        }
        return student;
      })
    )
    setSelectedStudent(null);
  }

  return (
    <div className="app">
      <div className="container">

        <header className="header">
          <div>
            <p className="subtitle">STUDENT MANAGEMENT</p>
            <h1>Student Dashboard</h1>
            <p className="description">
              Add students and manage your student records easily.
            </p>
            </div>

            <div className="total-card">
              <span>Total Students</span>
              <strong>{totalStudents}</strong>
            </div>
        </header>

            <section className="form-section">
              <div className="section-heading">
                <div>
                  <h2>{selectedStudent ? "Edit Student" : 
                    "Add New Student"}</h2>
                  <p>{selectedStudent ? "Upadate Student details below":
                    "Enter Student details below"}</p>
                </div>
              </div>

              <StudentForm 
              onAddStudent={addStudent}
              selectedStudent={selectedStudent}
              onUpdateStudent={updateStudent} />

            </section>

            <div className="view-section">
              <button 
              className="view-btn"
              onClick={handleView}>
                View Student
              </button>
            </div>
            {showList && (
              <StudentList 
              students={students} 
              onRemoveStudent={removeStudent}
              onEditStudent={editStudent}
              />
            )}

            </div>

      </div>
  );
}

export default App;