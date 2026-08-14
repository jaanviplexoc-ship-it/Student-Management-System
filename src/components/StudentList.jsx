//StudentList.jsx

import { useState } from "react";
import Student from "./Student";

function StudentList({ students, onEditStudent, onDeleteStudent }) {

    return (
        <div className="student-list">

            <h2>Student List</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Course</th>
                        <th>Roll No</th>
                        <th>Age</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.course}</td>
                            <td>{student.rollno}</td>
                            <td>{student.age}</td>

                            <td>
                                <button onClick={() => onEditStudent(student)}>
                                    Edit
                                </button>

                                <button onClick={() => onDeleteStudent(student.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}

export default StudentList;

