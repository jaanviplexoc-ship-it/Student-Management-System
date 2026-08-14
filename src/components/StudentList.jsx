//StudentList.jsx

import { useState } from "react";
import Student from "./Student";

function StudentList({students,onRemoveStudent,onEditStudent}){

    return(

        
        <section className="student-list-section">
            <div className="list-header">
                <div>
                    <p className="subtitle">RECORDS</p>
                    <h2>Student List</h2>
                </div>
                <span className="student-count">
                    {students.length} Students
                </span>
            </div>

            {students.length === 0 ? (

                <div className="empty-state">
                    <div className="empty-icon">📋</div>

                    <h3>No Students Added</h3>

                    <p>
                        Add your first student using the form above.
                    </p>
                </div>
            ) : (
                <div className="student-grid">         
                    {students.map((student,index) => (
                        <Student 
                        key={index}
                        student={student}
                        onRemoveStudent={onRemoveStudent}
                        onEditStudent={onEditStudent} />
                    ))}
                </div>
            )}
        </section>
    );
};

export default StudentList;