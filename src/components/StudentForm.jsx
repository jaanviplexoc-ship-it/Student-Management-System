//StudentForm.jsx

import { useState,useEffect } from "react";

function StudentForm({onAddStudent,selectedStudent,onUpdateStudent}){
    const [name,setName] = useState("");
    const [course,setCourse] = useState("");
    const [rollno,setRollno] = useState("");
    const [age,setAge] = useState("");

    useEffect(()=>{
        if(selectedStudent){
            setName(selectedStudent.name);
            setCourse(selectedStudent.course);
            setRollno(selectedStudent.rollno);
            setAge(selectedStudent.age);
        }
    },[selectedStudent]);

    function handleSubmit(e){
        e.preventDefault();

        const newStudent = {
            name: name,
            course : course,
            rollno : rollno,
            age : age
        };

        if(selectedStudent){
            onUpdateStudent(newStudent);
        }

        else{

            onAddStudent(newStudent);

            setName("");
            setCourse("");
            setRollno("");
            setAge("");
        }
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
                    {selectedStudent ? "Update Student" : "+ Add Student"}
            </button>
        </form>
        
    );
}

export default StudentForm;