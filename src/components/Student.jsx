
function Student({student}) {

    return(
        <>
        <h3>{student.name}</h3>
        <p>Course : {student.course}</p>
        <p>Roll No. : {student.rollno}</p>
        <p>Age : {student.age}</p>

        <hr />
        </>
    )
};

export default Student;