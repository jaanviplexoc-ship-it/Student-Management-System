//StudentForm.jsx

import { useState } from "react";

function StudentForm({onAddStudent}){
    const [name,setName] = useState("");
    const [course,setCourse] = useState("");
    const [rollno,setRollno] = useState("");
    const [age,setAge] = useState("");

    function handleSubmit(e){
        e.preventDefault();

        const newStudent = {
            name: name,
            course : course,
            rollno : rollno,
            age : age
        };

        onAddStudent(newStudent);

        setName("");
        setCourse("");
        setRollno("");
        setAge("");
    }

    return(
        
        <form className="student-form" onSubmit={handleSubmit}>
            <div className="input-group">
            <label>Student Name : </label> 
            <input 
            type="text" 
            placeholder="Enter Name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="input-group">
            <label>Student Course : </label> 
            <input 
            type="text"
            placeholder="Enter Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)} />
            </div>

            <div className="input-group">
            <label>Student RollNo. : </label> 
            <input 
            type="text"
            placeholder="Enter Roll number"
            value={rollno}
            onChange={(e) => setRollno(e.target.value)} />
            </div>

            <div className="input-group">
            <label>Student Age : </label> 
            <input 
            type="text"
            placeholder="Enter Age"
            value={age}
            onChange={(e) => setAge(e.target.value)} />
            </div>

            <button 
            className="add-btn"
            type="submit">
                 + Add Student
            </button>
        </form>
        
    );
}

export default StudentForm;