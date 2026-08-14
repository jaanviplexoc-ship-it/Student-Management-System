//Student.jsx

function Student({student, onRemoveStudent,onEditStudent}) {

    return(
        <div className="student-card">
            <div className="student-top">
                <div className="avatar">
                    {student.name.charAt(0).toUpperCase()}
                </div>

                <div className="student-name">
                    <h3>{student.name}</h3>
                    <span>{student.course}</span>
                </div>
            </div>

            <div className="student-details">
                <div className="details">
                    <span>Roll Number - </span>
                    <strong>{student.rollno}</strong>
                </div>

                <div className="details">
                    <span>Age - </span>
                    <strong>{student.age}</strong>
                </div>

            </div>

            <button 
            className="edit-btn"
            onClick={() => onEditStudent(student)}>
                Edit Student
            </button>

            <button 
            className="remove-btn"
            onClick={()=>onRemoveStudent(student.rollno)} 
            >
                Remove Student
            </button>
        </div>
    );
}

export default Student;