import { useState } from "react";
import Student from "./Student";

function StudentList({students}){

    return(

        <>
        <h2>Student List</h2>

        {students.map((student,index) => (
            <Student key={index}
            student={student} />
        ))}
        </>
    )
};

export default StudentList;